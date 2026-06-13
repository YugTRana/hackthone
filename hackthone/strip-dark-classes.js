const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      if (file.endsWith('.ejs')) {
        results.push(file);
      }
    }
  });
  return results;
}

const viewsDir = path.join(__dirname, 'views');
const files = walk(viewsDir);

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;

  // Replace dark theme bootstrap classes
  const classesToRemove = [
    'text-white',
    'bg-dark-subtle',
    'bg-dark',
    'border-secondary'
  ];

  classesToRemove.forEach(cls => {
    // Regex to match the class as a whole word inside quotes or spaces
    const regex = new RegExp(`\\b${cls}\\b`, 'g');
    content = content.replace(regex, '');
  });
  
  // Clean up any double spaces inside class attributes resulting from removal
  content = content.replace(/class="([^"]*)"/g, (match, p1) => {
    return `class="${p1.replace(/\s+/g, ' ').trim()}"`;
  });
  
  // Clean up empty class="" attributes
  content = content.replace(/class=""/g, '');

  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log('Stripped classes from ' + file);
  }
});
