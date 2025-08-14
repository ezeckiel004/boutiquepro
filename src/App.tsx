import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { FeaturedSection } from './components/FeaturedSection';
import { FilterBar } from './components/FilterBar';
import { ProductCard } from './components/ProductCard';
import { products, Product } from './data/products';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 2000 });

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      // Category filter
      const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
      
      // Search filter
      const searchMatch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Price filter
      const priceMatch = product.price >= priceRange.min && product.price <= priceRange.max;
      
      return categoryMatch && searchMatch && priceMatch;
    });

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        // Assuming newer products have higher IDs
        filtered.sort((a, b) => Number(b.id) - Number(a.id));
        break;
      default:
        // Featured products (with badges first, then by rating)
        filtered.sort((a, b) => {
          if (a.badge && !b.badge) return -1;
          if (!a.badge && b.badge) return 1;
          return b.rating - a.rating;
        });
    }

    return filtered;
  }, [selectedCategory, searchQuery, sortBy, priceRange]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev; // Don't add duplicates for this demo
      }
      return [...prev, product];
    });
    
    // Show a toast notification (simplified)
    console.log(`Produit ajouté au panier: ${product.name}`);
  };

  const handleAddToWishlist = (product: Product) => {
    setWishlistItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handlePriceRangeChange = (min: number, max: number) => {
    setPriceRange({ min, max });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        cartCount={cartItems.length}
        wishlistCount={wishlistItems.length}
        onSearchChange={setSearchQuery}
        onCategoryChange={setSelectedCategory}
      />

      {selectedCategory === 'all' && !searchQuery && <FeaturedSection />}

      <FilterBar
        onSortChange={setSortBy}
        onPriceRangeChange={handlePriceRangeChange}
        selectedCategory={selectedCategory}
      />

      {/* Products Grid */}
      <main className="container mx-auto px-4 py-8">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Aucun produit trouvé
            </h3>
            <p className="text-gray-600 mb-6">
              Essayez de modifier vos filtres ou votre recherche
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setPriceRange({ min: 0, max: 2000 });
              }}
              className="bg-amber-500 text-white px-6 py-3 rounded-lg hover:bg-amber-600 transition-colors font-medium"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-16 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="font-bold text-lg">Boutique Pro</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Votre destination premium pour tous vos achats en ligne. 
                Qualité, service et satisfaction garantis.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Catégories</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Technologie</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mode</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Maison</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Beauté</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Service Client</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Nous contacter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Livraison</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Retours</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Suivez-nous</h4>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center hover:bg-gray-600 transition-colors cursor-pointer">
                  <span className="text-sm">f</span>
                </div>
                <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center hover:bg-gray-600 transition-colors cursor-pointer">
                  <span className="text-sm">@</span>
                </div>
                <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center hover:bg-gray-600 transition-colors cursor-pointer">
                  <span className="text-sm">in</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 Boutique Pro. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;