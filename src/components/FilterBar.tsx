import React, { useState } from 'react';
import { Filter, SlidersHorizontal, X } from 'lucide-react';

interface FilterBarProps {
  onSortChange: (sort: string) => void;
  onPriceRangeChange: (min: number, max: number) => void;
  selectedCategory: string;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  onSortChange,
  onPriceRangeChange,
  selectedCategory
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [selectedSort, setSelectedSort] = useState('featured');

  const sortOptions = [
    { value: 'featured', label: 'Mis en avant' },
    { value: 'price-low', label: 'Prix croissant' },
    { value: 'price-high', label: 'Prix décroissant' },
    { value: 'newest', label: 'Plus récents' },
    { value: 'rating', label: 'Mieux notés' }
  ];

  const handleSortChange = (sort: string) => {
    setSelectedSort(sort);
    onSortChange(sort);
  };

  const handlePriceChange = () => {
    onPriceRangeChange(priceRange.min, priceRange.max);
  };

  const categoryLabels: { [key: string]: string } = {
    all: 'Tous les produits',
    tech: 'Technologie',
    fashion: 'Mode',
    home: 'Maison',
    beauty: 'Beauté'
  };

  return (
    <>
      <div className="bg-white border-b border-gray-200 sticky top-20 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-semibold text-gray-900">
                {categoryLabels[selectedCategory]}
              </h2>
              <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                248 produits
              </span>
            </div>

            <div className="flex items-center space-x-4">
              {/* Desktop Sort */}
              <div className="hidden md:flex items-center space-x-2">
                <span className="text-sm text-gray-600">Trier par:</span>
                <select
                  value={selectedSort}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter Button */}
              <button
                onClick={() => setIsFilterOpen(true)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <SlidersHorizontal size={18} />
                <span className="hidden sm:inline">Filtres</span>
              </button>
            </div>
          </div>

          {/* Mobile Sort */}
          <div className="md:hidden mt-4">
            <select
              value={selectedSort}
              onChange={(e) => handleSortChange(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Filter Sidebar */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-50 lg:relative lg:inset-auto">
          <div className="fixed inset-0 bg-black bg-opacity-50 lg:hidden" onClick={() => setIsFilterOpen(false)} />
          
          <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl transform transition-transform lg:static lg:w-auto lg:shadow-none lg:transform-none">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Filtres</h3>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Price Range */}
              <div>
                <h4 className="font-medium mb-4">Fourchette de prix</h4>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <label className="text-sm text-gray-600">Min</label>
                      <input
                        type="number"
                        value={priceRange.min}
                        onChange={(e) => setPriceRange({ ...priceRange, min: Number(e.target.value) })}
                        className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-sm text-gray-600">Max</label>
                      <input
                        type="number"
                        value={priceRange.max}
                        onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                        className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                  </div>
                  
                  <input
                    type="range"
                    min="0"
                    max="2000"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                    className="w-full accent-amber-500"
                  />
                </div>
                
                <button
                  onClick={handlePriceChange}
                  className="w-full mt-4 bg-amber-500 text-white py-2 rounded-lg hover:bg-amber-600 transition-colors"
                >
                  Appliquer
                </button>
              </div>

              {/* Brand Filter */}
              <div>
                <h4 className="font-medium mb-4">Marques populaires</h4>
                <div className="space-y-2">
                  {['Apple', 'Samsung', 'Nike', 'Adidas', 'Sony'].map((brand) => (
                    <label key={brand} className="flex items-center space-x-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-gray-300 text-amber-500 focus:ring-amber-500" />
                      <span className="text-sm">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <h4 className="font-medium mb-4">Note minimum</h4>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <label key={rating} className="flex items-center space-x-2 cursor-pointer">
                      <input type="radio" name="rating" className="text-amber-500 focus:ring-amber-500" />
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={`text-sm ${i < rating ? 'text-amber-400' : 'text-gray-300'}`}
                          >
                            ★
                          </span>
                        ))}
                        <span className="text-sm text-gray-600">& plus</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};