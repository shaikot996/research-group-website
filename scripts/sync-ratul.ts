import {mkdir,writeFile} from "node:fs/promises";
import path from "node:path";
import {parseRatulProfileDoc} from "../lib/ratul-profile";
import {
  readGoogleServiceAccount,getGoogleDriveAccessToken,downloadGoogleDriveFile,GOOGLE_DOC_MIME
} from "../lib/google-drive";

if(process.env.NODE_ENV!=="production"){
  try{process.loadEnvFile(".env");}catch{/* CI supplies environment */}
}
const docId="1W-z6nzj7olZ8RP3k3Yh6fHq8XP6depJnA3SYAX7P5_Y";
async function main(){
  const account=readGoogleServiceAccount();
  if(!account)throw new Error("Ratul's editable profile requires the configured Drive service account.");
  const auth={type:"bearer" as const,value:await getGoogleDriveAccessToken(account)};
  const bytes=await downloadGoogleDriveFile(auth,{id:docId,name:"Ratul Mahanta — SAM Research Collaborator Profile (Editable)",mimeType:GOOGLE_DOC_MIME});
  const profile=parseRatulProfileDoc(bytes.toString("utf8"));
  const location=path.resolve("data/unlisted/ratul-mahanta.json");
  await mkdir(path.dirname(location),{recursive:true});
  await writeFile(location,JSON.stringify(profile,null,2)+"\n","utf8");
  console.log("[unlisted-affiliate] Synced Ratul Mahanta's public academic fields; editorial notes excluded.");
}
main().catch(error=>{console.error("[unlisted-affiliate] Cannot sync:",error);process.exitCode=1;});
