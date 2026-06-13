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

  // Replace legacy badges with standard status badges
  content = content.replace(/class="user-role-badge badge-manager"[^>]*>PART DELIVERED/g, 'class="status-badge status-info">PART DELIVERED');
  content = content.replace(/class="user-role-badge badge-user"[^>]*>DELIVERED/g, 'class="status-badge status-success">DELIVERED');
  
  content = content.replace(/class="user-role-badge badge-manager"[^>]*>PART RECEIVED/g, 'class="status-badge status-info">PART RECEIVED');
  content = content.replace(/class="user-role-badge badge-user"[^>]*>RECEIVED/g, 'class="status-badge status-success">RECEIVED');
  
  content = content.replace(/class="user-role-badge badge-manager"[^>]*>IN PROGRESS/g, 'class="status-badge status-info">IN PROGRESS');
  content = content.replace(/class="user-role-badge badge-user"[^>]*>DONE/g, 'class="status-badge status-success">DONE');

  // Strip dark theme colors from inline styles
  content = content.replace(/(style="[^"]*)background(-color)?:\s*rgba\([^)]+\)[^;]*;?\s*/g, '$1');
  content = content.replace(/(style="[^"]*)color:\s*#[a-fA-F0-9]{3,6}[^;]*;?\s*/g, '$1');
  content = content.replace(/(style="[^"]*)border(-color)?:\s*[^;]*rgba\([^)]+\)[^;]*;?\s*/g, '$1');
  
  // Clean up empty style attributes or style=""
  content = content.replace(/style="\s*"/g, '');
  
  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log('Updated ' + file);
  }
});
