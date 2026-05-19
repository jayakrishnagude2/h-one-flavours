const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'menu_items');
const htmlPath = path.join(__dirname, 'index.html');

// Read HTML
let html = fs.readFileSync(htmlPath, 'utf8');

// Rename files in menu_items
if (fs.existsSync(dir)) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        let newName = file.toLowerCase().replace(/\s+/g, '-');
        if (file !== newName) {
            fs.renameSync(path.join(dir, file), path.join(dir, newName));
        }
        
        // Replace in HTML
        // Replace exact match to avoid double replacement, but HTML might have different case.
        // We replace any case variation of the file name
        let oldNameRegex = new RegExp('menu_items/' + file.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'), 'gi');
        html = html.replace(oldNameRegex, 'menu_items/' + newName);
        
        // Also handle potential %20 if they exist
        let urlEncodedRegex = new RegExp('menu_items/' + encodeURIComponent(file).replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'), 'gi');
        html = html.replace(urlEncodedRegex, 'menu_items/' + newName);
    });
}

// Rename root images
const rootFiles = fs.readdirSync(__dirname);
rootFiles.forEach(file => {
    if (file.endsWith('.png') && file.includes('hero_biryani')) {
        let newName = file.toLowerCase().replace(/_/g, '-');
        if (file !== newName) {
            fs.renameSync(path.join(__dirname, file), path.join(__dirname, newName));
            let oldNameRegex = new RegExp(file.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'), 'gi');
            html = html.replace(oldNameRegex, newName);
        }
    }
    if (file.endsWith('.png') && file.includes('screen ')) {
        let newName = file.toLowerCase().replace(/\s+/g, '-');
        if (file !== newName) {
            fs.renameSync(path.join(__dirname, file), path.join(__dirname, newName));
        }
    }
});

fs.writeFileSync(htmlPath, html, 'utf8');
console.log('Done fixing images!');
