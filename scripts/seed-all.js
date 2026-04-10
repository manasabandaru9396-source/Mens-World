const suitsData = require('./suits-data.js');
const watchesData = require('./watches-data.js');
const footwearData = require('./footwear-data.js');
const fragrancesData = require('./fragrances-data.js');

const allData = {
  ...suitsData,
  ...watchesData,
  ...footwearData,
  ...fragrancesData
};

async function seedDatabase() {
  console.log('Seeding database with 20+ products per category...');
  
  for (const [categorySlug, categoryInfo] of Object.entries(allData)) {
    console.log(`Seeding category: ${categorySlug} (${categoryInfo.products.length} products)`);
    
    for (let i = 0; i < categoryInfo.products.length; i++) {
      const product = categoryInfo.products[i];
      try {
        const response = await fetch('http://localhost:3000/api/products', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            category: categorySlug,
            name: product.name,
            brand: product.brand,
            price: product.price,
            ...(product.originalPrice && { originalPrice: product.originalPrice }),
            rating: product.rating,
            image: product.image,
            relatedImages: product.relatedImages,
            badge: product.badge,
            description: product.description
          })
        });
        
        if (!response.ok) {
          throw new Error(`Failed to create product ${product.name}: ${response.statusText}`);
        }
        
        console.log(`  ✓ Created product ${i + 1}: ${product.name}`);
      } catch (error) {
        console.error(`  ✗ Failed to create product ${product.name}:`, error.message);
      }
      
      // Small delay to avoid overwhelming the server
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }
  
  console.log('Database seeding completed!');
  console.log('Categories seeded:');
  Object.entries(allData).forEach(([slug, data]) => {
    console.log(`  - ${slug}: ${data.products.length} products`);
  });
}

// Run the seeding function
seedDatabase().catch(console.error);
