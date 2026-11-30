// Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { validateEnquiry } from "./enquiry.ts";

const good = {
  name: "Thandi",
  email: "thandi@cafe.co.za",
  projectType: "Restaurant or hospitality website",
  budget: "Not sure yet",
  timeframe: "Within a month",
  description: "We need a menu page and online table bookings.",
};

test("accepts a valid enquiry", () => {
  assert.deepEqual(validateEnquiry(good).errors, {});
});

test("rejects bad email, unknown options, short description", () => {
  const { errors } = validateEnquiry({
    ...good,
    email: "nope",
    budget: "R1",
    description: "hi",
    whatsapp: "call me",
  });
  assert.deepEqual(Object.keys(errors).sort(), ["budget", "description", "email", "whatsapp"]);
});

test("ignores non-string input and trims", () => {
  const { data, errors } = validateEnquiry({ ...good, name: "  Sam  ", business: 42 });
  assert.equal(data.name, "Sam");
  assert.equal(data.business, "");
  assert.deepEqual(errors, {});
});
