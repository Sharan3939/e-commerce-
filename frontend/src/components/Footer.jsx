import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 py-14">
      <div className="container-custom">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr_1fr_1fr] mb-10">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">ShopKart</h3>
            <p className="text-sm leading-7 text-slate-400">
              A premium shopping experience with the best deals, trusted sellers, and fast delivery. Shop smarter and save more with every order.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Shop</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="/" className="hover:text-orange-400">Today's Deals</a></li>
              <li><a href="/" className="hover:text-orange-400">Customer Service</a></li>
              <li><a href="/" className="hover:text-orange-400">Gift Cards</a></li>
              <li><a href="/" className="hover:text-orange-400">Sell on ShopKart</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Categories</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="/" className="hover:text-orange-400">Electronics</a></li>
              <li><a href="/" className="hover:text-orange-400">Fashion</a></li>
              <li><a href="/" className="hover:text-orange-400">Home & Kitchen</a></li>
              <li><a href="/" className="hover:text-orange-400">Beauty</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>Email: support@shopkart.com</li>
              <li>Phone: +1 800 123 4567</li>
              <li>Address: 200 Commerce St, City Center</li>
            </ul>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-slate-300 shadow-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-orange-400">Trusted shopping</p>
              <p className="mt-2 text-lg font-semibold text-white">Secure checkout, 24/7 support, and fast delivery.</p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-slate-400">
              <span className="rounded-full border border-slate-700 px-4 py-2">Privacy</span>
              <span className="rounded-full border border-slate-700 px-4 py-2">Returns</span>
              <span className="rounded-full border border-slate-700 px-4 py-2">Help Center</span>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-7 text-sm text-slate-500 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <p>&copy; 2026 ShopKart. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <a href="/" className="hover:text-orange-400">Terms of Service</a>
            <a href="/" className="hover:text-orange-400">Privacy Policy</a>
            <a href="/" className="hover:text-orange-400">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
