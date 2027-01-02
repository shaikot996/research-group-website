import {strict as assert} from "node:assert";
import {parseRatulProfileDoc} from "../lib/ratul-profile";
const input=[
 "NAME","Ratul Mahanta","SAM PROFILE ROLE","Collaborator",
 "INSPIRE-HEP","https://inspirehep.net/authors/1744386",
 "ABOUT ME","Public biography.","RESEARCH INTERESTS","String cosmology","Conformal field theory",
 "CURRENT RESEARCH / PROJECTS","RSGI funded project",
 "SECTION: Verification Sources","INSPIRE: https://inspirehep.net/authors/1744386",
 "SECTION: Editorial Notes (not intended for public display)","Do not show secret draft notes."
].join("\n");
const p=parseRatulProfileDoc(input);
assert.equal(p.name,"Ratul Mahanta");
assert.equal(p.interests.length,2);
assert.equal(p.sources[0].label,"INSPIRE");
assert.ok(!JSON.stringify(p).includes("secret draft"));
assert.throws(()=>parseRatulProfileDoc(input.replace("1744386","0000000")));
console.log("Unlisted collaborator Google Doc parser tests passed.");
