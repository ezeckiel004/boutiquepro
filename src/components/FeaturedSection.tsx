import React from 'react';
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react';

export const FeaturedSection: React.FC = () => {
  const features = [
    {
      icon: <Zap className="text-amber-500" size={24} />,
      title: 'Livraison rapide',
      description: 'Livraison gratuite dès 50€'
    },
    {
      icon: <Shield className="text-green-500" size={24} />,
      title: 'Paiement sécurisé',
      description: 'Transactions 100% sécurisées'
    },
    {
      icon: <Truck className="text-blue-500" size={24} />,
      title: 'Retour gratuit',
      description: '30 jours pour changer d\'avis'
    }
  ];

  return (
    <section className="bg-gradient-to-br from-slate-50 to-gray-100 py-16">
      <div className="container mx-auto px-4">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-600 rounded-3xl p-8 lg:p-12 mb-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white bg-opacity-10 rounded-full -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-500 bg-opacity-20 rounded-full translate-y-24 -translate-x-24"></div>
          
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">
              Découvrez nos
              <span className="text-amber-400 block">dernières nouveautés</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Une sélection premium de produits dans tous les secteurs. 
              Qualité garantie, prix imbattables.
            </p>
            <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center space-x-2 group">
              <span>Explorer maintenant</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 p-3 bg-gray-50 rounded-xl">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Category Highlights */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {[
            {
              title: 'Tech & Gadgets',
              subtitle: 'Les dernières innovations',
              image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400',
              color: 'from-blue-600 to-purple-600'
            },
            {
              title: 'Mode & Style',
              subtitle: 'Tendances actuelles',
              image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400',
              color: 'from-pink-500 to-rose-500'
            },
            {
              title: 'Maison & Déco',
              subtitle: 'Votre intérieur idéal',
              image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
              color: 'from-green-500 to-teal-500'
            },
            {
              title: 'Beauté & Bien-être',
              subtitle: 'Prenez soin de vous',
              image: 'https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?auto=compress&cs=tinysrgb&w=400',
              color: 'from-amber-500 to-orange-500'
            }
          ].map((category, index) => (
            <div
              key={index}
              className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-500"
            >
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-80 group-hover:opacity-90 transition-opacity`}></div>
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                <p className="text-sm opacity-90">{category.subtitle}</p>
                <ArrowRight size={20} className="mt-3 group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};