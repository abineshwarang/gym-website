const fs = require('fs');
const path = require('path');

function copyFolderRecursiveSync(source, target) {
    if (!fs.existsSync(source)) return;
    if (!fs.existsSync(target)) {
        fs.mkdirSync(target, { recursive: true });
    }

    if (fs.lstatSync(source).isDirectory()) {
        const files = fs.readdirSync(source);
        files.forEach((file) => {
            const curSource = path.join(source, file);
            const curTarget = path.join(target, file);
            if (fs.lstatSync(curSource).isDirectory()) {
                copyFolderRecursiveSync(curSource, curTarget);
            } else {
                fs.copyFileSync(curSource, curTarget);
            }
        });
    }
}

// 1. Copy assets from root src/assets to frontend/src/assets
const srcAssets = path.join(__dirname, 'src', 'assets');
const destAssets = path.join(__dirname, 'frontend', 'src', 'assets');

if (fs.existsSync(srcAssets)) {
    copyFolderRecursiveSync(srcAssets, destAssets);
    console.log('✅ Successfully synced all gym image assets into frontend/src/assets');
}

// 2. Ensure root images directory exists
const imagesDir = path.join(__dirname, 'frontend', 'src', 'assets', 'images');
if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true });
}

// 3. Copy generated hero image from artifacts if available
const artifactHero = `C:\\Users\\Asus\\.gemini\\antigravity-ide\\brain\\7ba520d2-6147-4f76-9fc6-d90f578353fd\\grand_fitness_hero_1785036248352.png`;

if (fs.existsSync(artifactHero)) {
    fs.copyFileSync(artifactHero, path.join(imagesDir, 'hero.png'));
    console.log('✨ High-resolution Gym Hero Banner installed.');
}

