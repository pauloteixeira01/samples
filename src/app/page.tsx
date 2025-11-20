/* eslint-disable @next/next/no-img-element */
"use client";

// import React, { useState } from "react";
import { ShoppingCart, Play, Pause, Trash2, CreditCard } from "lucide-react";

import { samples } from "../utils/samples";
// import { categories } from "../utils/categories";
import { useAddAndRemoveToCart } from "./hooks/AddAndRemoveToCart/useAddAndRemoveToCart";
import { useHandlePlayPause } from "./hooks/HandlePlayPause/useHandlePlayPause";
import { useProcessPayment } from "./hooks/ProcessPayment/useProcessPayment";
import { useHandleCheckOut } from "./hooks/HandleCheckOut/useHandleCheckOut";

const DrumSampleStore = () => {
  // const [selectedCategory, setSelectedCategory] = useState("todos");
  const { addToCart, removeFromCart, cart, setCart, totalPrice } =
    useAddAndRemoveToCart();
  const { handlePlayPause, playingId } = useHandlePlayPause();
  const {
    processPayment,
    showCart,
    setShowCart,
    showCheckout,
    setShowCheckout,
  } = useProcessPayment(setCart);
  const { handleCheckout } = useHandleCheckOut(setShowCheckout);

  // const filteredSamples =
  //   selectedCategory === "todos"
  //     ? samples
  //     : samples.filter((s) => s.category === selectedCategory);

  return (
    <div className='min-h-screen bg-linear-to-br from-gray-900 via-purple-900 to-black text-white'>
      {/* Header */}
      <header className='bg-black/50 backdrop-blur-md sticky top-0 z-50 border-b border-purple-500/30'>
        <div className='container mx-auto px-4 py-4 flex justify-between items-center'>
          <div className='flex items-center gap-3'>
            <div className='w-10 h-10 bg-linear-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold text-xl'>
              DS
            </div>
            <h1 className='text-2xl font-bold'>DrumSamples Pro</h1>
          </div>
          <button
            onClick={() => setShowCart(!showCart)}
            className='relative bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg flex items-center gap-2 transition'
          >
            <ShoppingCart size={20} />
            {cart.length > 0 && (
              <span className='absolute -top-2 -right-2 bg-pink-500 text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold'>
                {cart.length}
              </span>
            )}
            <span>Carrinho</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className='container mx-auto px-4 py-16 text-center'>
        <h2 className='text-5xl font-bold mb-4 bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent'>
          Samples Profissionais de Bateria
        </h2>
        <p className='text-xl text-gray-300 max-w-2xl mx-auto'>
          Eleve seu som com samples de alta qualidade em WAV 24-bit. Prontos
          para samplepads e produção.
        </p>
      </section>

      {/* Products Grid */}
      <section className='container mx-auto px-4 pb-16'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {samples.map((sample) => (
            <div
              key={sample.id}
              className='bg-gray-800/50 backdrop-blur rounded-xl overflow-hidden border border-purple-500/30 hover:border-purple-500 transition'
            >
              <img
                src={sample.image}
                alt={sample.name}
                className='w-full h-48 object-cover'
              />
              <div className='p-6'>
                <h3 className='text-xl font-bold mb-2'>{sample.name}</h3>
                <p className='text-gray-400 mb-4 text-sm'>
                  {sample.description}
                </p>

                <div className='flex items-center justify-between mb-4'>
                  <span className='text-2xl font-bold text-purple-400'>
                    R$ {sample.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => handlePlayPause(sample.id)}
                    className='bg-gray-700 hover:bg-gray-600 p-2 rounded-full transition'
                  >
                    {playingId === sample.id ? (
                      <Pause size={20} />
                    ) : (
                      <Play size={20} />
                    )}
                  </button>
                </div>

                <button
                  onClick={() => addToCart(sample)}
                  disabled={cart.some((item) => item.id === sample.id)}
                  className={`w-full py-3 rounded-lg font-semibold transition ${
                    cart.find((item) => item.id === sample.id)
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  }`}
                >
                  {cart.find((item) => item.id === sample.id)
                    ? "No Carrinho"
                    : "Adicionar ao Carrinho"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cart Sidebar */}
      {showCart && (
        <div className='fixed inset-0 bg-black/50 z-50 flex justify-end'>
          <div className='bg-gray-900 w-full max-w-md h-full overflow-y-auto shadow-2xl'>
            <div className='p-6 border-b border-gray-700 flex justify-between items-center'>
              <h3 className='text-2xl font-bold'>Seu Carrinho</h3>
              <button
                onClick={() => setShowCart(false)}
                className='text-gray-400 hover:text-white'
              >
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <div className='p-8 text-center text-gray-400'>
                <ShoppingCart size={48} className='mx-auto mb-4 opacity-50' />
                <p>Seu carrinho está vazio</p>
              </div>
            ) : (
              <>
                <div className='p-6 space-y-4'>
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className='bg-gray-800 p-4 rounded-lg flex justify-between items-center'
                    >
                      <div>
                        <h4 className='font-semibold'>{item.name}</h4>
                        <p className='text-purple-400 font-bold'>
                          R$ {item.price.toFixed(2)}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className='text-red-400 hover:text-red-300 transition'
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className='p-6 border-t border-gray-700'>
                  <div className='flex justify-between mb-4 text-xl'>
                    <span className='font-semibold'>Total:</span>
                    <span className='font-bold text-purple-400'>
                      R$ {totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className='w-full bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition'
                  >
                    <CreditCard size={20} />
                    Finalizar Compra
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <div className='fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4'>
          <div className='bg-gray-900 rounded-xl p-8 max-w-md w-full border border-purple-500/30'>
            <h3 className='text-2xl font-bold mb-6'>Finalizar Compra</h3>
            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-semibold mb-2'>
                  Nome Completo
                </label>
                <input
                  type='text'
                  className='w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500'
                />
              </div>
              <div>
                <label className='block text-sm font-semibold mb-2'>
                  Email
                </label>
                <input
                  type='email'
                  className='w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500'
                />
              </div>
              <div>
                <label className='block text-sm font-semibold mb-2'>
                  Número do Cartão
                </label>
                <input
                  type='text'
                  placeholder='1234 5678 9012 3456'
                  className='w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500'
                />
              </div>
              <div className='grid grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-semibold mb-2'>
                    Validade
                  </label>
                  <input
                    type='text'
                    placeholder='MM/AA'
                    className='w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500'
                  />
                </div>
                <div>
                  <label className='block text-sm font-semibold mb-2'>
                    CVV
                  </label>
                  <input
                    type='text'
                    placeholder='123'
                    className='w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500'
                  />
                </div>
              </div>
              <div className='pt-4 border-t border-gray-700'>
                <div className='flex justify-between mb-4 text-lg'>
                  <span>Total a pagar:</span>
                  <span className='font-bold text-purple-400'>
                    R$ {totalPrice.toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={processPayment}
                  className='w-full bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-3 rounded-lg font-bold transition'
                >
                  Confirmar Pagamento
                </button>
                <button
                  onClick={() => setShowCheckout(false)}
                  className='w-full mt-2 bg-gray-700 hover:bg-gray-600 py-3 rounded-lg font-bold transition'
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className='bg-black/50 border-t border-purple-500/30 py-8'>
        <div className='container mx-auto px-4 text-center text-gray-400'>
          <p>&copy; 2024 DrumSamples Pro. Todos os direitos reservados.</p>
          <p className='text-sm mt-2'>
            Samples profissionais em WAV 24-bit para samplepads
          </p>
        </div>
      </footer>
    </div>
  );
};

export default DrumSampleStore;
