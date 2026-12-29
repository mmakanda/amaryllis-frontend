import test from "node:test";
import assert from "node:assert/strict";
import { backendUrl } from "../src/lib/backend.ts";
test("legacy origin, trailing slash and existing /api/v1 converge", () => {
  for (const url of ["https://example.test","https://example.test/","https://example.test/api/v1","https://example.test/api/v1/"]) {
    process.env.BACKEND_API_URL = url;
    assert.equal(backendUrl("contact/"),"https://example.test/api/v1/contact/");
    assert.equal(backendUrl("auth/login"),"https://example.test/api/v1/auth/login");
  }
});
test("unsafe upstream configuration rejected",()=>{
  for(const url of ["ftp://example.test","https://u:p@example.test","https://example.test/?secret=x"]) {
    process.env.BACKEND_API_URL=url;
    assert.throws(()=>backendUrl("chat/"));
  }
});
test("server environment overrides old public URL",()=>{
  process.env.BACKEND_API_URL="https://backend.test";
  process.env.NEXT_PUBLIC_API_URL="http://localhost:8000/api/v1";
  assert.equal(backendUrl("waitlist/"),"https://backend.test/api/v1/waitlist/");
});
