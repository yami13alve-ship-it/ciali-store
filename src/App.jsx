import React, { useState, useMemo } from 'react';
import { ShoppingCart, X, Plus, Minus, Menu, Search, CreditCard, Smartphone, DollarSign } from 'lucide-react';

const products = [
  { id: 1, name: "PISTOLA HIDROGEL GRANDE", price: 36, category: "Juguetes", image: "https://via.placeholder.com/400x400/9333ea/ffffff?text=Pistola+Hidrogel" },
  { id: 2, name: "SET GANCHOS ROPA", price: 24.3, category: "Hogar", image: "https://via.placeholder.com/400x400/ec4899/ffffff?text=Ganchos+Ropa" },
  { id: 3, name: "RELOJ DE PARED", price: 18.9, category: "Hogar", image: "https://via.placeholder.com/400x400/3b82f6/ffffff?text=Reloj+Pared" },
  { id: 4, name: "DISPENSADOR", price: 24.3, category: "Hogar", image: "https://via.placeholder.com/400x400/10b981/ffffff?text=Dispensador" },
  { id: 5, name: "DISPENSADOR DE ARROZ", price: 34, category: "Hogar", image: "https://via.placeholder.com/400x400/f59e0b/ffffff?text=Dispensador+Arroz" },
  { id: 6, name: "SET DE NECESER HELLO KITTY X3", price: 70, category: "Accesorios", image: "https://via.placeholder.com/400x400/ec4899/ffffff?text=Hello+Kitty" },
  { id: 7, name: "VENTILADOR BUHO", price: 30, category: "Hogar", image: "https://via.placeholder.com/400x400/8b5cf6/ffffff?text=Ventilador+Buho" },
  { id: 8, name: "BOLSA NAVIDEÑA M", price: 2, category: "Decoración", image: "https://via.placeholder.com/400x400/ef4444/ffffff?text=Bolsa+M" },
  { id: 9, name: "BOLSA NAVIDEÑA L", price: 3, category: "Decoración", image: "https://via.placeholder.com/400x400/ef4444/ffffff?text=Bolsa+L" },
  { id: 10, name: "BOLSA NAVIDEÑA XL", price: 4, category: "Decoración", image: "https://via.placeholder.com/400x400/ef4444/ffffff?text=Bolsa+XL" },
  { id: 11, name: "SET DE STIKERS EN CAJA", price: 11.9, category: "Papelería", image: "https://via.placeholder.com/400x400/f59e0b/ffffff?text=Stikers+Caja" },
  { id: 12, name: "STIKERS X20 CAJA", price: 6.5, category: "Papelería", image: "https://via.placeholder.com/400x400/f59e0b/ffffff?text=Stikers+x20" },
  { id: 13, name: "STIKERS KUROMI", price: 3.5, category: "Papelería", image: "https://via.placeholder.com/400x400/ec4899/ffffff?text=Kuromi" },
  { id: 14, name: "PAÑITOS HUMEDOS X30 LATA", price: 5, category: "Bebés", image: "https://via.placeholder.com/400x400/06b6d4/ffffff?text=Pañitos" },
  { id: 15, name: "SPIDERMAN HIDROGEL", price: 55, category: "Juguetes", image: "https://via.placeholder.com/400x400/ef4444/ffffff?text=Spiderman" },
  { id: 16, name: "BOLAS DE HIDROGEL", price: 4, category: "Juguetes", image: "https://via.placeholder.com/400x400/8b5cf6/ffffff?text=Bolas+Hidrogel" },
  { id: 17, name: "VENTILADOR HELLO KITTY", price: 37.5, category: "Hogar", image: "https://via.placeholder.com/400x400/ec4899/ffffff?text=Ventilador+Kitty" },
  { id: 18, name: "MORDEDOR ANIMALES", price: 12.5, category: "Bebés", image: "https://via.placeholder.com/400x400/10b981/ffffff?text=Mordedor" },
  { id: 19, name: "SONAJA ANIMALITO MUSICAL", price: 17.5, category: "Bebés", image: "https://via.placeholder.com/400x400/f59e0b/ffffff?text=Sonaja+Musical" },
  { id: 20, name: "SONAJA CON MORDEDOR", price: 15.5, category: "Bebés", image: "https://via.placeholder.com/400x400/06b6d4/ffffff?text=Sonaja" },
  { id: 21, name: "PELUCHE JALAPITA", price: 25, category: "Juguetes", image: "https://via.placeholder.com/400x400/ec4899/ffffff?text=Peluche" },
  { id: 22, name: "SONAJA X 3 CAJA", price: 22, category: "Bebés", image: "https://via.placeholder.com/400x400/10b981/ffffff?text=Sonaja+x3" },
  { id: 23, name: "PIZARRA ROLLO", price: 9.5, category: "Papelería", image: "https://via.placeholder.com/400x400/3b82f6/ffffff?text=Pizarra" },
  { id: 24, name: "AGENDA IMANTADA CUADR", price: 16.5, category: "Papelería", image: "https://via.placeholder.com/400x400/8b5cf6/ffffff?text=Agenda" },
  { id: 25, name: "LLAVERO OREJAS", price: 14.9, category: "Accesorios", image: "https://via.placeholder.com/400x400/ec4899/ffffff?text=Llavero+Orejas" },
  { id: 26, name: "LLAVERO DISEÑO", price: 16.5, category: "Accesorios", image: "https://via.placeholder.com/400x400/f59e0b/ffffff?text=Llavero" },
  { id: 27, name: "LAMPARA COLECCIÓN", price: 27, category: "Hogar", image: "https://via.placeholder.com/400x400/f59e0b/ffffff?text=Lampara" },
  { id: 28, name: "PERRITO BAILARIN", price: 27, category: "Juguetes", image: "https://via.placeholder.com/400x400/10b981/ffffff?text=Perrito" },
  { id: 29, name: "CARRITO", price: 10.5, category: "Juguetes", image: "https://via.placeholder.com/400x400/3b82f6/ffffff?text=Carrito" },
  { id: 30, name: "MUÑECAS X2 ED ES", price: 38, category: "Juguetes", image: "https://via.placeholder.com/400x400/ec4899/ffffff?text=Muñecas" },
  { id: 31, name: "CHANCHITO BAILARIN", price: 22, category: "Juguetes", image: "https://via.placeholder.com/400x400/ec4899/ffffff?text=Chanchito" },
  { id: 32, name: "PISTOLA DINO", price: 22, category: "Juguetes", image: "https://via.placeholder.com/400x400/10b981/ffffff?text=Pistola+Dino" },
  { id: 33, name: "BINGO", price: 23.5, category: "Juegos de Mesa", image: "https://via.placeholder.com/400x400/ef4444/ffffff?text=Bingo" },
  { id: 34, name: "CUADERNO STIKERS", price: 7.9, category: "Papelería", image: "https://via.placeholder.com/400x400/8b5cf6/ffffff?text=Cuaderno" },
  { id: 35, name: "DINO LUCES-HUMO", price: 45, category: "Juguetes", image: "https://via.placeholder.com/400x400/10b981/ffffff?text=Dino+Luces" },
  { id: 36, name: "CARRITO TRANSF", price: 26.9, category: "Juguetes", image: "https://via.placeholder.com/400x400/f59e0b/ffffff?text=Carrito+Transf" },
  { id: 37, name: "TREN JIRAFA MUSICAL-LUCES", price: 25.9, category: "Juguetes", image: "https://via.placeholder.com/400x400/06b6d4/ffffff?text=Tren+Jirafa" },
  { id: 38, name: "MUÑECAS FLEXIBLE-ACCESORIOS", price: 21.9, category: "Juguetes", image: "https://via.placeholder.com/400x400/ec4899/ffffff?text=Muñecas+Flex" },
  { id: 39, name: "GRANJA DE ZENON", price: 79, category: "Juguetes", image: "https://via.placeholder.com/400x400/10b981/ffffff?text=Granja+Zenon" },
  { id: 40, name: "LANZA AGUA", price: 89, category: "Juguetes", image: "https://via.placeholder.com/400x400/06b6d4/ffffff?text=Lanza+Agua" },
  { id: 41, name: "PISTA DE 3 NIVELES", price: 47.9, category: "Juguetes", image: "https://via.placeholder.com/400x400/3b82f6/ffffff?text=Pista+3+Niveles" },
  { id: 42, name: "MUÑECA-PERRITO", price: 35, category: "Juguetes", image: "https://via.placeholder.com/400x400/ec4899/ffffff?text=Muñeca+Perrito" },
  { id: 43, name: "CARRO CONTROL REMOTO G", price: 22.9, category: "Juguetes", image: "https://via.placeholder.com/400x400/ef4444/ffffff?text=Control+Remoto" },
  { id: 44, name: "LUDO", price: 5.9, category: "Juegos de Mesa", image: "https://via.placeholder.com/400x400/f59e0b/ffffff?text=Ludo" },
  { id: 45, name: "SANDALIAS CHICAS", price: 15.9, category: "Calzado", image: "https://via.placeholder.com/400x400/ec4899/ffffff?text=Sandalias" },
  { id: 46, name: "BARBIE SET MAQUILLAJE", price: 20.5, category: "Belleza", image: "https://via.placeholder.com/400x400/ec4899/ffffff?text=Barbie+Makeup" },
  { id: 47, name: "SET DE MAQUILLAJE", price: 23.9, category: "Belleza", image: "https://via.placeholder.com/400x400/8b5cf6/ffffff?text=Maquillaje" },
  { id: 48, name: "SET DESOMBRA UNIC", price: 14, category: "Belleza", image: "https://via.placeholder.com/400x400/ec4899/ffffff?text=Sombra" },
  { id: 49, name: "OSO LOTSO TOY STORY", price: 35, category: "Juguetes", image: "https://via.placeholder.com/400x400/ec4899/ffffff?text=Oso+Lotso" },
  { id: 50, name: "SET PULCERAS", price: 15.5, category: "Accesorios", image: "https://via.placeholder.com/400x400/f59e0b/ffffff?text=Pulseras" }
];

const categories = [...new Set(products.map(p => p.category))];

const paymentMethods = [
  { id: 'visa', name: 'Visa', icon: CreditCard },
  { id: 'mastercard', name: 'Mastercard', icon: CreditCard },
  { id: 'amex', name: 'American Express', icon: CreditCard },
  { id: 'paypal', name: 'PayPal', icon: DollarSign },
  { id: 'yape', name: 'Yape', icon: Smartphone },
  { id: 'plin', name: 'Plin', icon: Smartphone },
  { id: 'mercadopago', name: 'Mercado Pago', icon: DollarSign },
  { id: 'transferencia', name: 'Transferencia Bancaria', icon: DollarSign }
];

export default function CialiStore() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('');
  const [orderComplete, setOrderComplete] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = selectedCategory === 'Todos' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    if (selectedPayment && cart.length > 0) {
      setOrderComplete(true);
      setTimeout(() => {
        setCart([]);
        setShowCheckout(false);
        setOrderComplete(false);
        setSelectedPayment('');
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>

      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-lg sticky top-0 z-40 border-b-4 border-purple-300">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              CIALI STORE
            </h1>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setShowMenu(!showMenu)}
                className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
              >
                <Menu className="w-6 h-6" />
              </button>
              
              <button 
                onClick={() => setShowCart(true)}
                className="relative p-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
              >
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="mt-4 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Categories */}
          <div className={`${showMenu ? 'block' : 'hidden'} md:block mt-4 overflow-x-auto`}>
            <div className="flex gap-2 pb-2">
              <button
                onClick={() => setSelectedCategory('Todos')}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition ${
                  selectedCategory === 'Todos' 
                    ? 'bg-purple-600 text-white' 
                    : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                Todos
              </button>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap transition ${
                    selectedCategory === cat 
                      ? 'bg-purple-600 text-white' 
                      : 'bg-gray-200 hover:bg-gray-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="h-48 overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x400/9333ea/ffffff?text=Producto';
                  }}
                />
              </div>
              <div className="p-4">
                <p className="text-xs text-purple-600 font-semibold mb-1">{product.category}</p>
                <h3 className="font-bold text-gray-800 mb-2 h-12 overflow-hidden">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-purple-600">S/ {product.price.toFixed(2)}</span>
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Agregar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
          <div className="bg-white w-full max-w-md h-full overflow-y-auto shadow-2xl">
            <div className="p-6 border-b sticky top-0 bg-white z-10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Carrito de Compras</h2>
                <button onClick={() => setShowCart(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6">
              {cart.length === 0 ? (
                <p className="text-center text-gray-500 py-8">Tu carrito está vacío</p>
              ) : (
                <>
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-4 mb-4 pb-4 border-b">
                      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/400x400/9333ea/ffffff?text=Producto';
                          }}
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm mb-1">{item.name}</h3>
                        <p className="text-purple-600 font-bold">S/ {item.price.toFixed(2)}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-8 h-8 bg-gray-200 rounded-lg hover:bg-gray-300 flex items-center justify-center"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-8 h-8 bg-gray-200 rounded-lg hover:bg-gray-300 flex items-center justify-center"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="ml-auto text-red-500 hover:text-red-700"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="mt-6 pt-6 border-t">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-xl font-semibold">Total:</span>
                      <span className="text-3xl font-bold text-purple-600">S/ {total.toFixed(2)}</span>
                    </div>
                    <button
                      onClick={() => {
                        setShowCart(false);
                        setShowCheckout(true);
                      }}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-pink-700 transition"
                    >
                      Proceder al Pago
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b sticky top-0 bg-white">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">Finalizar Compra</h2>
                <button onClick={() => setShowCheckout(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {orderComplete ? (
              <div className="p-8 text-center">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-2xl font-bold text-green-600 mb-2">¡Compra Exitosa!</h3>
                <p className="text-gray-600">Gracias por tu compra en CIALI STORE</p>
              </div>
            ) : (
              <div className="p-6">
                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-4">Resumen del Pedido</h3>
                  {cart.map(item => (
                    <div key={item.i