import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { addToCart } from '../redux/cartSlice';
import { productService, cartService } from '../services/authService';
import { Star, ShoppingCart, Check, Heart, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await productService.getById(id);
        setProduct(response.data.product);
        setSelectedImage(response.data.product.image);
      } catch (error) {
        toast.error('Failed to load product');
        navigate('/');
      } finally {
        setLoading(false);
      }

    };
    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Please login first');
      navigate('/login');
      return;
    }

    try {
      await cartService.addToCart({ productId: id, quantity });
      dispatch(addToCart({ product, quantity }));
      toast.success('Added to cart!');
    } catch {
      toast.error('Failed to add to cart');
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">Loading product...</div>;
  }

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">Product not found</div>;
  }

  return (
    <div className="min-h-screen bg-slate-950 py-10 text-slate-100">
      <div className="container-custom">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to shop
        </button>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="glass-panel border-white/10 bg-slate-900/80 p-8">
            <div className="grid gap-8 lg:grid-cols-[0.4fr_1fr]">
              <div className="space-y-4">
                <div className="rounded-[2rem] border border-white/10 bg-slate-950 p-4 shadow-xl">
                  <img src={selectedImage} alt={product.name} className="h-96 w-full object-contain" />
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[product.image, product.image, product.image].map((image, index) => (
                    <button
                      key={`thumb-${index}`}
                      type="button"
                      onClick={() => setSelectedImage(image)}
                      className="rounded-3xl border border-slate-700 bg-slate-950 p-3 transition hover:border-cyan-400"
                    >
                      <img src={image} alt={`${product.name}-${index}`} className="h-24 w-full object-contain" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3 text-sm text-cyan-300">
                  <span className="rounded-full bg-cyan-400/10 px-3 py-2 uppercase tracking-[0.3em] text-cyan-200">{product.category}</span>
                  <span className="rounded-full bg-slate-800 px-3 py-2 text-slate-300">{product.stock > 0 ? 'In stock' : 'Out of stock'}</span>
                </div>
                <h1 className="text-4xl font-extrabold text-white">{product.name}</h1>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/90 px-4 py-3 text-sm text-slate-200">
                    <Star className="h-4 w-4 text-amber-400" /> {product.rating || 5}.0 ({product.reviews} reviews)
                  </div>
                  <div className="rounded-full bg-slate-900/90 px-4 py-3 text-sm text-slate-200">
                    Premium choice
                  </div>
                </div>
                <div className="space-y-3 text-slate-300">
                  <p>{product.description}</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <div className="rounded-3xl border border-slate-700 bg-slate-950/80 p-4">
                      <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Seller</p>
                      <p className="mt-2 text-lg font-semibold text-white">{product.seller || 'Top Seller'}</p>
                    </div>
                    <div className="rounded-3xl border border-slate-700 bg-slate-950/80 p-4">
                      <p className="text-sm uppercase tracking-[0.2em] text-slate-500">SKU</p>
                      <p className="mt-2 text-lg font-semibold text-white">{product._id.slice(0, 8)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="glass-panel border-white/10 bg-slate-900/80 p-8">
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 text-center shadow-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Your premium cart</p>
              <div className="mt-3 flex items-end justify-center gap-3">
                <p className="text-4xl font-extrabold text-white">${product.price}</p>
                {product.originalPrice && <p className="text-sm text-slate-400 line-through">${product.originalPrice}</p>}
              </div>
              <p className="mt-3 text-sm text-slate-400">Limited-time offer · Free express delivery</p>
            </div>

            <div className="mt-8 space-y-6">
              <div className="rounded-[1.75rem] border border-slate-700 bg-slate-950/90 p-6">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Quantity</p>
                <div className="mt-4 flex items-center gap-3 rounded-full border border-slate-700 bg-slate-900 px-3 py-3">
                  <button className="rounded-full bg-slate-800 px-4 py-2 text-xl text-slate-100" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                  <span className="w-14 text-center text-lg font-semibold">{quantity}</span>
                  <button className="rounded-full bg-brand-500 px-4 py-2 text-xl text-white" onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>+</button>
                </div>
              </div>

              <div className="grid gap-4">
                <button onClick={handleAddToCart} className="flex items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-brand-600">
                  <ShoppingCart className="h-5 w-5" /> Add to Cart
                </button>
                <button onClick={() => navigate('/checkout')} className="rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/10">
                  Buy Now
                </button>
                <button className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-900/90 px-6 py-4 text-sm font-semibold text-slate-200 transition hover:border-cyan-400">
                  <Heart className="h-5 w-5 text-pink-400" /> Add to Wishlist
                </button>
              </div>
            </div>

            <div className="mt-8 rounded-[1.75rem] border border-slate-700 bg-slate-950/90 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Product specs</p>
              <ul className="mt-4 space-y-4 text-sm text-slate-300">
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-cyan-400" /> Ultra-fast delivery guarantee</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-cyan-400" /> 24/7 premium support</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-cyan-400" /> Verified product authenticity</li>
              </ul>
            </div>
          </motion.div>
        </div>

        <section className="mt-12 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-glass">
          <h2 className="text-2xl font-bold text-white">Similar premium products</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="rounded-[1.75rem] border border-slate-700 bg-slate-950/90 p-5 text-slate-200">
                <div className="h-48 rounded-[1.5rem] bg-slate-800" />
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-400">Tech</p>
                    <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs text-cyan-200">Best seller</span>
                  </div>
                  <p className="text-lg font-semibold text-white">Product title preview</p>
                  <p className="text-sm text-slate-400">Starting at $199</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
