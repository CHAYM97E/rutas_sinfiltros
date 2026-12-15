
import fs from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

const root = process.cwd()
const publicDir = path.join(root, "public")

async function walk(dir) {
  const files = []
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...await walk(fullPath))
    } else {
      files.push(fullPath)
    }
  }
  return files
}

const allFiles = await walk(publicDir)
const images = allFiles.filter(file => /\.(webp|jpeg|png)$/i.test(file))
const replacements = []

for (const file of images) {
  const output = file.replace(/\.(webp|jpeg|png)$/i, ".webp")

  try {
    await fs.access(output)
    console.log("Kayna deja, skipped:", path.basename(output))
    continue
  } catch {}

  try {
    await sharp(file)
      .rotate()
      .resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(output)

    const oldPath = path.relative(publicDir, file).split(path.sep).join("/")
    const newPath = path.relative(publicDir, output).split(path.sep).join("/")
    replacements.push([oldPath, newPath])

    console.log("Converted:", oldPath)
  } catch (error) {
    console.error("Error:", file, error.message)
  }
}

console.log(`\nSalaw ${replacements.length} tsawer. Les images originales baqyin.`)
console.log("Ma tbdel ta code automatiquement daba. Khassna nراجعو les références bach ma nkhsroch site.")
