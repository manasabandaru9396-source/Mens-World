import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CategoryContent from './CategoryContent';

// This is a server component that generates params for static site generation
export function generateStaticParams() {
  return [
    { slug: 'collections' },
    { slug: 'royal-suits' },
    { slug: 'luxury-watches' },
    { slug: 'fine-footwear' },
    { slug: 'premium-fragrances' },
    { slug: 'shirts' },
    { slug: 'pants' },
  ];
}

interface PageProps {
  params: { slug: string };
}

const CategoryPage = ({ params }: PageProps) => {
  // Ensure we have a default slug if none provided
  const categorySlug = params?.slug || 'collections';

  return (
    <div className="min-h-screen bg-royal-black flex flex-col">
      <Navbar />
      
      {/* CategoryContent is a client component that handles dynamic fetching */}
      <main className="flex-grow">
        <CategoryContent slug={categorySlug} />
      </main>
      
      <Footer />
    </div>
  );
};

export default CategoryPage;
