const http = require('http');

const categoryData = {
  'collections': {
    title: 'All Collections',
    description: 'Discover our complete range of luxury men\'s fashion',
    products: [
      { id: 101, name: 'Royal Oxford Suit', brand: 'Kingsmen Tailors', price: '$2,850', originalPrice: '$3,200', rating: 4.9, image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=600&auto=format&fit=crop', relatedImages: ['https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&fit=crop', 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&fit=crop', 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&fit=crop'], badge: 'Best Seller', description: 'Premium double-breasted suit in fine wool' },
      { id: 102, name: 'Midnight Gold Chronograph', brand: 'Royal Timepieces', price: '$8,500', rating: 5.0, image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=600&auto=format&fit=crop', relatedImages: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&fit=crop', 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&fit=crop', 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&fit=crop'], badge: 'Exclusive', description: 'Swiss movement with 18k gold bezel' },
      { id: 103, name: 'Artisan Leather Briefcase', brand: 'Heritage Leather', price: '$1,250', rating: 4.8, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop', relatedImages: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&fit=crop', 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&fit=crop', 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&fit=crop'], description: 'Hand-stitched full-grain leather' }
    ]
  }
};

async function seedDatabase() {
  console.log('Seeding database with products...');
  
  for (const [categorySlug, categoryInfo] of Object.entries(categoryData)) {
    console.log(`Seeding category: ${categorySlug}`);
    
    for (const product of categoryInfo.products) {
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
        
        console.log(`  Created product: ${product.name}`);
      } catch (error) {
        console.error(`  Failed to create product ${product.name}:`, error);
      }
    }
  }
  
  console.log('Database seeding completed!');
}

// Run the seeding function
seedDatabase().catch(console.error);
