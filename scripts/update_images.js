const fs = require('fs');
const path = require('path');

const productsPath = 'backend/data/products.json';
const imagesDir = 'frontend/public/images';

const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
const imageFiles = fs.readdirSync(imagesDir);

function findImageForName(name) {
    // Try exact name.jpg
    let fileName = `${name}.jpg`;
    if (imageFiles.includes(fileName)) return fileName;

    // Try name..jpg (some files have double dots)
    fileName = `${name}..jpg`;
    if (imageFiles.includes(fileName)) return fileName;

    // Try case insensitive or slightly different
    const matchingFile = imageFiles.find(f => f.toLowerCase().startsWith(name.toLowerCase()));
    if (matchingFile) return matchingFile;

    return null;
}

Object.keys(products).forEach(categoryKey => {
    products[categoryKey].products.forEach(product => {
        const imageName = findImageForName(product.name);
        if (imageName) {
            product.image = `/images/${imageName}`;
            console.log(`Updated ${product.name} to /images/${imageName}`);
        } else {
            console.warn(`No image found for ${product.name}`);
        }
    });
});

fs.writeFileSync(productsPath, JSON.stringify(products, null, 2));
console.log('Finished updating products.json');
