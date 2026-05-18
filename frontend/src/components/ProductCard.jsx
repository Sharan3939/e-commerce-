import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';

export default function ProductCard({ product }) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link to={`/product/${product._id}`} className="group">
      <div className="card overflow-hidden h-full flex flex-col border border-slate-200 hover:border-orange-300 transition-shadow duration-200">
        <div className="relative bg-slate-100 h-52 flex items-center justify-center overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
          {discount > 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              {discount}% off
            </span>
          )}
        </div>

        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center rounded-full bg-orange-100 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-700">
              {product.category}
            </span>
            <h3 className="mt-3 text-sm font-semibold text-slate-900 line-clamp-2 group-hover:text-orange-600">
              {product.name}
            </h3>
          </div>

          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <div className="flex items-center gap-0.5 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3 w-3 ${i < product.rating ? 'fill-current' : 'opacity-30'}`}
                  />
                ))}
              </div>
              <span>({product.reviews || 0})</span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xl font-bold text-slate-900">${product.price}</p>
                {product.originalPrice && (
                  <p className="text-sm text-slate-500 line-through">${product.originalPrice}</p>
                )}
              </div>
              <span className={`text-xs font-semibold uppercase ${product.stock > 0 ? 'text-emerald-700 bg-emerald-100' : 'text-red-700 bg-red-100'} rounded-full px-2 py-1`}>
                {product.stock > 0 ? 'In stock' : 'Out of stock'}
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="text-sm text-slate-500">View details</span>
            <div className="rounded-full bg-orange-500 p-2 text-white shadow-sm transition group-hover:bg-orange-600">
              <ShoppingCart className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
