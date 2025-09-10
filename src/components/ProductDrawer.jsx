import React, { useState, useEffect } from 'react';
import { X, BookX } from 'lucide-react';
import { formatPrice } from '../utils/formatters';
import useRelativeTime from '../hooks/useRelativeTime';

const ProductDrawer = ({ product, isOpen, onClose }) => {
  const updatedText = useRelativeTime(product?.lastUpdated);

  const hasError =
    !product ||
    product.price == null ||
    !product.name;

  if (!isOpen) return null;

  if (hasError) {
    const errorFields = [];
    if (!product) {
      errorFields.push("Product data missing entirely.");
    } else {
      if (product.price == null) errorFields.push("Missing Product Price.");
      if (!product.name) errorFields.push("Missing Product Name.");
    }

    return (
      <>
        <div
          className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity ${
            isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
          onClick={onClose}
          aria-hidden="true"
        ></div>
        <div
          className={`fixed right-0 top-0 z-50 h-full w-full max-w-xl overflow-y-auto border-l border-white/10 bg-[#0c1326] shadow-2xl shadow-black/50 transition-transform lg:max-w-3xl transform ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawerTitle"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                <span id="drawerSymbol" className="text-sm font-semibold tracking-tight text-cyan-300">
                  {product && product.name ? product.name.charAt(0) : "?"}
                </span>
              </div>
              <div className="flex flex-col">
                <h3 id="drawerTitle" className="text-[20px] tracking-tight font-semibold text-white">
                  {product && product.name ? product.name : "Unknown Product"}
                </h3>
                <p className="text-xs text-slate-400">Details</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={onClose} className="rounded-lg border border-white/10 bg-white/5 p-2 transition hover:border-rose-400/40 hover:bg-rose-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/30" aria-label="Close panel">
                <X className="h-4 w-4 text-slate-300" />
              </button>
            </div>
          </div>
          <div className="mt-16 flex flex-col items-center justify-center text-center p-6">
            <div className="mb-4 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-inner">
              <BookX className="h-8 w-8 text-rose-400" />
            </div>
            <h2 className="text-[25px] tracking-tight font-semibold text-white">Data Missing!</h2>
            <p className="mt-1 max-w-sm text-lg text-slate-400">
              Some important details are missing for this product:
            </p>
            <ul className="list-disc list-inside text-sm text-slate-400 mt-2 text-left">
              {errorFields.map((field, index) => (
                <li key={index}>{field}</li>
              ))}
            </ul>
          </div>
        </div>
      </>
    );
  }
  
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={onClose}
        aria-hidden="true"
      ></div>
      <div
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-xl overflow-y-auto border-l border-white/10 bg-[#0c1326] shadow-2xl shadow-black/50 transition-transform lg:max-w-3xl transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawerTitle"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
              <span id="drawerSymbol" className="text-sm font-semibold tracking-tight text-cyan-300">{product.name.charAt(0)}</span>
            </div>
            <div className="flex flex-col">
              <h3 id="drawerTitle" className="text-[20px] tracking-tight font-semibold text-white">{product.name}</h3>
              <p className="text-xs text-slate-400">Details</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="rounded-lg border border-white/10 bg-white/5 p-2 transition hover:border-rose-400/40 hover:bg-rose-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/30" aria-label="Close panel">
              <X className="h-4 w-4 text-slate-300" />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-5">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex justify-between items-start">
              <div className="flex flex-col">
                <p className="text-xs text-slate-400 uppercase">Price</p>
                {hasDiscount ? (
                  <>
                    <span className="text-[28px] font-semibold tracking-tight text-white">₹{formatPrice(product.discountPrice)}</span>
                    <span className="text-xs text-slate-400 line-through">₹{formatPrice(product.price)}</span>
                  </>
                ) : (
                  <span className="text-[28px] font-semibold tracking-tight text-white">₹{formatPrice(product.price)}</span>
                )}
              </div>
            </div>
            
            <div className="mt-4">
              <p className="text-sm tracking-tight font-semibold text-white">Product Image</p>
              <div className="relative mt-2">
                <div className="rounded-xl border border-white/10 bg-[#0b1224] p-3 flex justify-center items-center">
                  <img src={product.image} alt={product.name} className="max-w-full max-h-48 object-contain" />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h4 className="mb-3 text-[18px] tracking-tight font-semibold text-white">Details</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-[#0b1224] p-3">
                <p className="text-xs text-slate-400 uppercase">Name</p>
                <span className="text-sm font-semibold tracking-tight text-white mt-1 block">{product.name}</span>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0b1224] p-3">
                <p className="text-xs text-slate-400 uppercase">Category</p>
                <span className="text-sm font-semibold tracking-tight text-white mt-1 block">{product.category || 'N/A'}</span>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0b1224] p-3">
                <p className="text-xs text-slate-400 uppercase">Stock</p>
                <span className="text-sm font-semibold tracking-tight text-white mt-1 block">{product.stock || 'N/A'}</span>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0b1224] p-3">
                <p className="text-xs text-slate-400 uppercase">Last Updated</p>
                <span className="text-sm font-semibold tracking-tight text-white mt-1 block">{updatedText}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h4 className="mb-3 text-[18px] tracking-tight font-semibold text-white">Description</h4>
            <p className="text-sm leading-relaxed text-slate-300">{product.description || 'N/A'}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDrawer;