import { NextResponse } from 'next/server';
import { getProductsByCategory, getAllCategories } from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params;
    
    if (slug === 'collections') {
      const categories = await getAllCategories();
      const allProducts = Object.values(categories).flatMap(cat => cat.products);
      return NextResponse.json({
        title: "All Collections",
        description: "Discover our complete range of luxury men's fashion",
        products: allProducts
      });
    }

    const categories = await getAllCategories();
    
    // Check if slug is a valid category
    if (!categories[slug]) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }
    
    const categoryData = categories[slug];
    return NextResponse.json(categoryData);
  } catch (error) {
    console.error('Error fetching category:', error);
    return NextResponse.json({ error: 'Failed to fetch category' }, { status: 500 });
  }
}
