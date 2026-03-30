import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";

const SUPABASE_URL = "https://tqlehhfvlimtgqozqwmb.supabase.co";
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
const BUCKET = "projetos";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const PUBLIC_DIR = path.resolve("public");

// Files/folders to upload
const TARGETS = [
  "koplai",
  "codorna",
  "beautydesk",
  "youh",
  "capas",
  "clientes-logos",
  "Rafael.png",
  "arkeAnimation.webm",
  "arkeBranco.svg",
  "FAVICON.svg",
];

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const map = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".gif": "image/gif",
  };
  return map[ext] || "application/octet-stream";
}

function listFiles(target) {
  const fullPath = path.join(PUBLIC_DIR, target);
  const stat = fs.statSync(fullPath);
  if (stat.isFile()) return [target];

  const results = [];
  for (const entry of fs.readdirSync(fullPath)) {
    const rel = path.join(target, entry);
    const full = path.join(PUBLIC_DIR, rel);
    if (fs.statSync(full).isFile()) results.push(rel);
  }
  return results;
}

async function uploadFile(relativePath) {
  const fullPath = path.join(PUBLIC_DIR, relativePath);
  const stat = fs.statSync(fullPath);

  // Skip files with no extension (likely binary non-media)
  if (!path.extname(relativePath)) {
    console.log(`⏭  Skipping (no extension): ${relativePath}`);
    return;
  }

  const fileBuffer = fs.readFileSync(fullPath);
  const contentType = getMimeType(relativePath);
  // Normalize path separator for Supabase (use forward slashes)
  const storagePath = relativePath.replace(/\\/g, "/");

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(storagePath, fileBuffer, {
      contentType,
      upsert: true,
    });

  if (error) {
    console.error(`✗  ${storagePath} — ${error.message}`);
  } else {
    const sizeMB = (stat.size / 1024 / 1024).toFixed(2);
    console.log(`✓  ${storagePath} (${sizeMB} MB)`);
  }
}

async function main() {
  console.log(`Uploading to Supabase bucket: ${BUCKET}\n`);

  const allFiles = [];
  for (const target of TARGETS) {
    try {
      allFiles.push(...listFiles(target));
    } catch {
      console.warn(`⚠  Not found: ${target}`);
    }
  }

  console.log(`${allFiles.length} files to upload\n`);

  for (const file of allFiles) {
    await uploadFile(file);
  }

  console.log("\nDone.");
}

main();
