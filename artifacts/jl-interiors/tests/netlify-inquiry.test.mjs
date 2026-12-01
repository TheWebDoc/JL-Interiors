import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { NETLIFY_FORM_NAME, submitNetlifyInquiry } from "../src/lib/netlify-inquiry.ts";

const inquiry = {
  name: "Test & Verify",
  email: "test@example.com",
  phone: "+1 250 555 0100",
  service: "Commercial Construction",
  message: "A project with accents: café & an = sign.",
  website: "",
};

test("posts every field URL-encoded to Netlify without the old API", async () => {
  let called = false;
  const result = await submitNetlifyInquiry(inquiry, "/", async (url, options) => {
    called = true;
    assert.equal(url, "/");
    assert.equal(options.method, "POST");
    assert.equal(options.headers["Content-Type"], "application/x-www-form-urlencoded");
    const body = new URLSearchParams(options.body);
    assert.equal(body.get("form-name"), NETLIFY_FORM_NAME);
    for (const [key, value] of Object.entries(inquiry)) assert.equal(body.get(key), value);
    return new Response("", { status: 200 });
  });
  assert.ok(called);
  assert.equal(result.reference, undefined);
  assert.match(result.message, /submitted/);
});

test("static detection form declares the same form name and field names", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const form = html.match(/<form[\s\S]*?<\/form>/)[0];
  assert.ok(form.includes(`name="${NETLIFY_FORM_NAME}"`));
  assert.ok(form.includes('data-netlify="true"'));
  assert.ok(form.includes('data-netlify-honeypot="website"'));
  for (const field of ["form-name", ...Object.keys(inquiry)]) {
    assert.ok(form.includes(`name="${field}"`), field);
  }
});

test("blank optional phone and honeypot are encoded as empty strings", async () => {
  await submitNetlifyInquiry({ ...inquiry, phone: undefined, website: undefined }, "/", async (_, options) => {
    const body = new URLSearchParams(options.body);
    assert.equal(body.get("phone"), "");
    assert.equal(body.get("website"), "");
    return new Response("", { status: 200 });
  });
});

test("preserves honeypot input for Netlify's spam filtering", async () => {
  await submitNetlifyInquiry({ ...inquiry, website: "bot input" }, "/", async (_, options) => {
    assert.equal(new URLSearchParams(options.body).get("website"), "bot input");
    return new Response("", { status: 200 });
  });
});

for (const status of [400, 404, 429, 500]) {
  test(`does not report success when Netlify responds ${status}`, async () => {
    await assert.rejects(submitNetlifyInquiry(inquiry, "/", async () => new Response("", { status })));
  });
}

test("does not report success if the network fails", async () => {
  await assert.rejects(submitNetlifyInquiry(inquiry, "/", async () => { throw new TypeError("Network failed"); }));
});
