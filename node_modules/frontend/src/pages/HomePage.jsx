import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { setProducts, setLoading, setError } from '../redux/productSlice';
import { productService } from '../services/authService';
import ProductCard from '../components/ProductCard';
import { Search, Sparkles, Clock3, Star, ChevronRight } from 'lucide-react';

const heroCards = [
  { title: 'AI-powered search', detail: 'Find the perfect product in seconds.' },
  { title: 'Express delivery', detail: 'Premium shipping for top orders.' },
  { title: 'Secure payments', detail: 'Multiple trusted checkout options.' },
];

const reviews = [
  { name: 'Aarya', text: 'Smooth checkout and premium products. Top user experience!', rating: 5 },
  { name: 'Riya', text: 'The interface feels like a world-class brand store.', rating: 5 },
  { name: 'Nikhil', text: 'Modern layout, fast search and beautiful product cards.', rating: 5 },
];

const brands = ['Nike', 'Apple', 'Samsung', 'Sony', 'Adidas', 'Microsoft'];

export default function HomePage() {
  const dispatch = useDispatch();
  const { products, pages, currentPage, loading } = useSelector((state) => state.products);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      dispatch(setLoading(true));
      try {
        const response = await productService.getAll({ category, search, page: currentPage, limit: 8 });
        dispatch(setProducts(response.data));
        dispatch(setError(null));
      } catch {
        dispatch(setError('Unable to load homepage products'));
      } finally {
        dispatch(setLoading(false));
      }
    };
    fetchProducts();
  }, [category, search, currentPage, dispatch]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await productService.getCategories();
        setCategories(response.data.categories);
      } catch (error) {
        console.error(error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.18),_transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(124,58,237,0.15),_transparent_25%),#020617] py-16">
        <div className="container-custom grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cyan-200 backdrop-blur-sm">
              New premium shopping experience</p>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Shop like a startup worth billions.
            </h1>
            <p className="max-w-2xl text-base text-slate-300 sm:text-lg">
              Discover luxury electronics, fashion, and lifestyle picks with advanced AI search, premium deals, and a hyper-modern storefront.
            </p>

            <div className="grid gap-4 sm:grid-cols-2 lg:w-full">
              <div className="glass-panel border-white/10 bg-white/10 text-slate-100">
                <p className="text-sm uppercase tracking-[0.25em] text-cyan-200">Featured offer</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Up to 60% off</h2>
                <p className="mt-3 text-sm text-slate-300">On best-selling tech and accessories for a limited time.</p>
              </div>
              <div className="glass-panel border-white/10 bg-white/10 text-slate-100">
                <p className="text-sm uppercase tracking-[0.25em] text-cyan-200">AI search</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Voice & smart filters</h2>
                <p className="mt-3 text-sm text-slate-300">Find products with faster results and guided recommendations.</p>
              </div>
            </div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glass backdrop-blur-xl">
            <div className="absolute -left-4 -top-4 h-24 w-24 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="absolute -right-5 top-20 h-24 w-24 rounded-full bg-violet-500/20 blur-3xl" />
            <div className="flex flex-col gap-6">
              <div className="rounded-[1.75rem] bg-slate-950/90 p-6 shadow-xl ring-1 ring-white/10">
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>Flash sale</span>
                  <span className="inline-flex items-center gap-2 text-cyan-300"><Clock3 className="h-4 w-4" /> 08:23:12</span>
                </div>
                <h2 className="mt-4 text-3xl font-bold text-white">Premium Gear Drop</h2>
                <p className="mt-3 text-sm text-slate-400">Limited stock on selected sneakers, smart devices, and designer essentials.</p>
                <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-600">
                  Shop Now <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {heroCards.map((card) => (
                  <div key={card.title} className="rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6 text-slate-100 shadow-xl">
                    <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">{card.title}</p>
                    <p className="mt-3 text-lg font-semibold">{card.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container-custom py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-8">
            <div className="flex flex-col gap-6 rounded-[2rem] border border-slate-800 bg-slate-950/95 p-8 shadow-glass">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Best Seller</p>
                  <h2 className="mt-2 text-3xl font-extrabold text-white">Top picks of the week</h2>
                </div>
                <button className="rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-cyan-300 shadow-lg ring-1 ring-white/10 hover:bg-slate-800">
                  See all
                </button>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {loading ? (
                  Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="h-72 rounded-[2rem] bg-slate-900/70 animate-pulse" />
                  ))
                ) : (
                  products.slice(0, 4).map((product) => <ProductCard key={product._id} product={product} />)
                )}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="glass-panel border-white/10 bg-slate-900/80">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Trending categories</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {['Gaming', 'Smartphones', 'Fitness', 'Luxury'].map((item) => (
                    <button key={item} className="rounded-3xl border border-white/10 bg-white/5 px-4 py-5 text-left text-sm text-slate-100 transition hover:border-cyan-400 hover:bg-cyan-500/10">
                      <p className="text-base font-semibold">{item}</p>
                      <p className="mt-1 text-slate-400">Curated picks</p>
                    </button>
                  ))}
                </div>
              </div>
              <div className="glass-panel border-white/10 bg-slate-900/80">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Customer love</p>
                <div className="mt-6 space-y-5">
                  {reviews.map((review) => (
                    <div key={review.name} className="rounded-3xl bg-slate-950/90 p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-semibold text-white">{review.name}</h3>
                          <p className="text-sm text-slate-400">Verified shopper</p>
                        </div>
                        <div className="flex items-center gap-1 text-amber-400">
                          {Array.from({ length: review.rating }).map((_, index) => (<Star key={index} className="h-4 w-4" />))}
                        </div>
                      </div>
                      <p className="mt-4 text-sm text-slate-300">{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-6 rounded-[2rem] border border-slate-800 bg-slate-950/95 p-8 shadow-glass">
            <div className="space-y-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Featured brands</p>
              <div className="grid grid-cols-3 gap-4 sm:grid-cols-2">
                {brands.map((brand) => (
                  <div key={brand} className="rounded-3xl bg-slate-900/90 p-4 text-center text-sm font-semibold text-slate-100 shadow-lg">
                    {brand}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-brand-gradient p-6 text-white shadow-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">Stay in the loop</p>
              <h2 className="mt-4 text-2xl font-semibold">Join our AI-powered newsletter</h2>
              <p className="mt-3 text-sm text-cyan-100/80">Receive personalized deals, launch alerts, and curated luxury recommendations.</p>
              <button className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100">
                Subscribe now
              </button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
