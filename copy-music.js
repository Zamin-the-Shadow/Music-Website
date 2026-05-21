const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '..', 'Music');
const dest = path.join(__dirname, 'public', 'music');

// Create dest folder if it doesn't exist
if (!fs.existsSync(dest)) {
  fs.mkdirSync(dest, { recursive: true });
  console.log('Created public/music directory');
}

// Copy all files
const files = fs.readdirSync(src);
let copied = 0;
files.forEach(file => {
  const srcFile = path.join(src, file);
  const destFile = path.join(dest, file);
  if (fs.statSync(srcFile).isFile()) {
    fs.copyFileSync(srcFile, destFile);
    console.log(`Copied: ${file}`);
    copied++;
  }
});

console.log(`\nDone! Copied ${copied} files to public/music/`);
