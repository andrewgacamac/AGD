const fs = require('fs');

function replaceAGD(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    const original = content;
    content = content.replace(/\bAGD(?!\s+Analytics)\b/g, 'AGD Analytics');

    if (original !== content) {
        fs.writeFileSync(filePath, content);
        console.log(`Changed: ${filePath}`);
    } else {
        console.log(`No changes: ${filePath}`);
    }
}

replaceAGD('index.html');
