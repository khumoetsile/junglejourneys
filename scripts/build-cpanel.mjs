import { cpSync, mkdirSync, rmSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const deployDir = resolve(root, "deploy");

console.log("Building production site...");
execSync("npm run build:static", { cwd: root, stdio: "inherit" });

console.log("Packaging cPanel upload folder...");
rmSync(deployDir, { recursive: true, force: true });
mkdirSync(deployDir, { recursive: true });

cpSync(resolve(root, "dist/public"), deployDir, { recursive: true });
cpSync(resolve(root, "scripts/mail-bridge.php"), resolve(deployDir, "mail-bridge.php"));
cpSync(resolve(root, "scripts/cpanel.htaccess"), resolve(deployDir, ".htaccess"));

console.log("");
console.log("Done! Upload everything inside the deploy/ folder to cPanel public_html:");
console.log(`  ${deployDir}`);
console.log("");
console.log("Steps:");
console.log("  1. cPanel → File Manager → public_html");
console.log("  2. Upload all files from deploy/ (replace existing site files)");
console.log("  3. Visit https://junglejourneys.co.bw/contact and test the form");
