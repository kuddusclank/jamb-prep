#!/usr/bin/env node
/**
 * Generates the official JAMBPrep by LecternIQ Windows (MSIX / Microsoft Store) package bundle
 * via PWABuilder's packaging service, computes exact Windows Package Family Names (PFN),
 * and keeps .well-known/windows-app-web-link synchronized.
 *
 * Usage:
 *   node scripts/generate-windows-package.mjs
 *   node scripts/generate-windows-package.mjs --package-id="12345LecternIQ.JAMBPrep" --publisher-id="CN=YOUR-PARTNER-CENTER-GUID"
 */

import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import path from "node:path";

const execFileAsync = promisify(execFile);

async function extractZipArchive(zipPath, targetDir) {
  try {
    await execFileAsync("unzip", ["-o", zipPath, "-d", targetDir]);
  } catch (err) {
    // Info-ZIP exits with code 1 on non-fatal warnings (e.g. Windows backslash path separators)
    if (err && typeof err === "object" && "code" in err && err.code === 1) {
      return;
    }
    throw err;
  }
}

const CROCKFORD_ALPHABET = "0123456789abcdefghjkmnpqrstvwxyz";
const SIDELOAD_OID_SUFFIX = ", OID.2.25.311729368913984317654407730594956997722=1";
const DEFAULT_DEV_PUBLISHER_CN = "CN=3a54a224-05dd-42aa-85bd-3f3c1478fdca";

function parseArg(flag, fallback) {
  const prefix = `--${flag}=`;
  const found = process.argv.find((arg) => arg.startsWith(prefix));
  return found ? found.slice(prefix.length).trim() : fallback;
}

export function computeWindowsPackageFamilyName(packageId, publisherDistinguishedName) {
  const digest = createHash("sha256")
    .update(Buffer.from(publisherDistinguishedName, "utf16le"))
    .digest()
    .subarray(0, 8);
  let bits = "";
  for (const byte of digest) {
    bits += byte.toString(2).padStart(8, "0");
  }
  bits += "0"; // 64 bits + 1 trailing zero bit = 65 bits (13 x 5-bit Crockford chars)
  let hash = "";
  for (let i = 0; i < 65; i += 5) {
    hash += CROCKFORD_ALPHABET[parseInt(bits.slice(i, i + 5), 2)];
  }
  return `${packageId}_${hash}`;
}

async function main() {
  const rootDir = process.cwd();
  const repoParentDir = path.resolve(rootDir, "..");

  const packageId = parseArg("package-id", process.env.WINDOWS_PACKAGE_ID || "LecternIQ.JAMBPrep");
  const publisherCommonName = parseArg(
    "publisher-id",
    process.env.WINDOWS_PUBLISHER_ID || DEFAULT_DEV_PUBLISHER_CN
  );
  const publisherDisplayName = parseArg(
    "publisher-display-name",
    process.env.WINDOWS_PUBLISHER_DISPLAY_NAME || "LecternIQ"
  );
  const version = parseArg("version", "1.0.2.0");
  const classicVersion = parseArg("classic-version", "1.0.1.0");
  const outDir = parseArg("out-dir", path.join(repoParentDir, "jambprep-windows"));
  const downloadsDir = parseArg("downloads-dir", "");

  const manifestPath = path.join(rootDir, "public", "site.webmanifest");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));

  const storePfn = computeWindowsPackageFamilyName(packageId, publisherCommonName);
  const sideloadPfn = computeWindowsPackageFamilyName(
    packageId,
    `${publisherCommonName}${SIDELOAD_OID_SUFFIX}`
  );

  // Sync Windows Web-to-App deep-link association files
  const webLinkEntries = Array.from(new Set([storePfn, sideloadPfn])).map((pfn) => ({
    packageFamilyName: pfn,
    paths: ["/*"],
    excludePaths: ["/api/*", "/admin/*"],
  }));
  const serializedWebLink = JSON.stringify(webLinkEntries, null, 2) + "\n";

  await writeFile(
    path.join(rootDir, "public", ".well-known", "windows-app-web-link"),
    serializedWebLink,
    "utf8"
  );
  await writeFile(path.join(rootDir, "public", "windows-app-web-link"), serializedWebLink, "utf8");

  console.log(`Windows Package Identity: ${packageId}`);
  console.log(`Publisher Display Name:   ${publisherDisplayName}`);
  console.log(`Publisher ID:             ${publisherCommonName}`);
  console.log(`Store PackageFamilyName:  ${storePfn}`);
  console.log(`Sideload PFN:             ${sideloadPfn}`);

  const payload = {
    name: "JAMBPrep",
    packageId,
    url: "https://jambprep.lecterniq.com/",
    version,
    allowSigning: true,
    classicPackage: {
      generate: true,
      version: classicVersion,
      url: "https://jambprep.lecterniq.com/?source=pwa",
    },
    publisher: {
      displayName: publisherDisplayName,
      commonName: publisherCommonName,
    },
    generateModernPackage: true,
    manifestUrl: "https://jambprep.lecterniq.com/site.webmanifest",
    manifest,
    images: {
      baseImage: "https://jambprep.lecterniq.com/icon-512.png",
      backgroundColor: "transparent",
      padding: 0.0,
    },
  };

  console.log("Requesting signed MSIX & Store bundle from PWABuilder Windows packaging service...");
  const response = await fetch("https://pwabuilder-windows-docker.azurewebsites.net/msix/generatezip", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errBody = await response.text();
    throw new Error(`PWABuilder packaging failed (${response.status}): ${errBody}`);
  }

  const zipBuffer = Buffer.from(await response.arrayBuffer());
  await mkdir(outDir, { recursive: true });
  const zipPath = path.join(repoParentDir, "jambprep-windows-bundle.zip");
  await writeFile(zipPath, zipBuffer);

  await extractZipArchive(zipPath, outDir);

  const identityInfo = [
    "JAMBPrep by LecternIQ — Windows Store & Sideload Package Metadata",
    "==================================================================",
    `Generated At:             ${new Date().toISOString()}`,
    `App Display Name:         JAMBPrep`,
    `Publisher Display Name:   ${publisherDisplayName}`,
    `Package Identity Name:    ${packageId}`,
    `Publisher ID:             ${publisherCommonName}`,
    `Version (Modern MSIX):    ${version}`,
    `Version (Classic AppX):   ${classicVersion}`,
    `Store PackageFamilyName:  ${storePfn}`,
    `Sideload PFN:             ${sideloadPfn}`,
    "",
    "IMPORTANT FOR MICROSOFT STORE SUBMISSION:",
    publisherCommonName === DEFAULT_DEV_PUBLISHER_CN
      ? "Currently using PWABuilder's test Publisher CN for sideload signing. Once reserved in Microsoft Partner Center (Product Management -> Product Identity), re-run:\n  node scripts/generate-windows-package.mjs --package-id=\"<PartnerCenterPackageId>\" --publisher-id=\"<PartnerCenterPublisherCN>\""
      : "Configured with custom Microsoft Partner Center Publisher ID — ready for Partner Center upload.",
    "",
  ].join("\n");

  await writeFile(path.join(outDir, "windows-package-info.txt"), identityInfo, "utf8");

  if (downloadsDir) {
    await mkdir(downloadsDir, { recursive: true });
    await extractZipArchive(zipPath, downloadsDir);
    await writeFile(path.join(downloadsDir, "windows-package-info.txt"), identityInfo, "utf8");
    await writeFile(`${downloadsDir}.zip`, zipBuffer);
    console.log(`Updated Downloads artifact directory: ${downloadsDir}`);
  }

  console.log(`Saved bundle archive: ${zipPath} (${(zipBuffer.length / 1024).toFixed(1)} KB)`);
  console.log(`Extracted Windows artifacts to: ${outDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
