import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { setProducts, setLoading, setError, setCurrentPage } from '../redux/productSlice';
import { productService } from '../services/authService';
import ProductCard from '../components/ProductCard';
import { Search } from 'lucide-react';

export default function ProductListingPage() {
  const dispatch = useDispatch();
  const { products, pages, currentPage, loading } = useSelector((state) => state.products);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      dispatch(setLoading(true));
      try {
        const response = await productService.getAll({
          search,
          category,
          sort: sortBy,
          page: currentPage,
          limit: 20,
        });
        dispatch(setProducts(response.data));
        dispatch(setError(null));
      } catch (error) {
        dispatch(setError('Unable to load products'));
      } finally {
        dispatch(setLoading(false));
      }
    };
    fetchProducts();
  }, [search, category, sortBy, currentPage, dispatch]);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await productService.getCategories();
        setCategories(response.data.categories);
      } catch (error) {
        console.error(error);
      }
    };
    loadCategories();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-10 dark:bg-slate-950">
      <div className="container-custom">
        <div className="mb-8 rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-glass backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-500">Explore products</p>
              <h1 className="mt-3 text-3xl font-extrabold text-slate-950 dark:text-white">Shop premium collections, curated for you</h1>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto]">
              <div className="flex items-center rounded-full border border-slate-200 bg-slate-100 px-4 py-3 dark:border-slate-700 dark:bg-slate-950">
                <Search className="mr-3 h-5 w-5 text-slate-400 dark:text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products, brands, categories"
                  className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <option value="popular">Most Popular</option>
                <option value="latest">Latest Arrivals</option>
                <option value="price_low">Price Low to High</option>
                <option value="price_high">Price High to Low</option>
              </select>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {['All', ...categories].slice(0, 8).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat === 'All' ? '' : cat)}
                className={`rounded-full px-4 py-3 text-sm font-semibold transition ${category === cat || (cat === 'All' && !category)
                  ? 'bg-brand-500 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {loading ? (
                Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="h-80 rounded-[2rem] bg-slate-200/80 animate-pulse dark:bg-slate-800" />
                ))
              ) : (
                products.map((product) => <ProductCard key={product._id} product={product} />)
              )}
            </div>

            {pages > 1 && (
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                {Array.from({ length: pages }, (_, i) => i + 1).map((pageNumber) => (
                  <button
                    key={pageNumber}
                    onClick={() => dispatch(setCurrentPage(pageNumber))}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${pageNumber === currentPage ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}
                  >
                    {pageNumber}
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          <aside className="space-y-6 rounded-[2rem] border border-slate-200 bg-white/85 p-6 shadow-glass backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-500">Flash Sale</p>
              <h2 className="mt-3 text-2xl font-bold text-slate-950 dark:text-white">24-hour premium deals</h2>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Grab top products before they disappear with curated discounts and concierge delivery.</p>
            </div>
            <div className="grid gap-4 rounded-[1.5rem] bg-brand-gradient p-6 text-white shadow-xl">
              <div className="flex items-center justify-between text-sm uppercase tracking-[0.3em] text-brand-100/90">
                <span>Sale ends in</span>
                <span>Live</span>
              </div>
              <div className="grid grid-cols-4 gap-3 text-center text-2xl font-semibold">
                {['08', '12', '43', '19'].map((item) => (
                  <div key={item} className="rounded-3xl bg-white/10 px-3 py-4 backdrop-blur-xl">{item}</div>
                ))}
              </div>
              <p className="text-xs uppercase tracking-[0.3em] text-brand-100/90">Hours Minutes Seconds Millis</p>
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Why shop here?</p>
              <ul className="mt-4 space-y-4 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-3"><span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-500" /> Free express delivery.</li>
                <li className="flex items-start gap-3"><span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-500" /> 1-year warranty on premium products.</li>
                <li className="flex items-start gap-3"><span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-500" /> Flexible returns and AI-guided search.</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
