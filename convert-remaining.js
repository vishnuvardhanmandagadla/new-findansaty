// Script to help convert remaining .tsx/.ts files to .jsx/.js
// This is a helper script - you'll need to manually review and convert files
// Run: node convert-remaining.js

const fs = require('fs');
const path = require('path');

const clientSrc = path.join(__dirname, 'client', 'src');

function findTsxFiles(dir) {
  const files = [];
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      files.push(...findTsxFiles(fullPath));
    } else if (item.endsWith('.tsx') || item.endsWith('.ts')) {
      files.push(fullPath);
    }
  }
  
  return files;
}

const tsxFiles = findTsxFiles(clientSrc);
console.log('Remaining .tsx/.ts files to convert:');
tsxFiles.forEach(file => {
  const relative = path.relative(__dirname, file);
  console.log(`  - ${relative}`);
});

console.log(`\nTotal: ${tsxFiles.length} files`);

