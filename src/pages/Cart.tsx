import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  ArrowLeft, ShoppingBag, Minus, Plus, Trash2,
  ShoppingCart, Truck, CreditCard
} from 'lucide-react';
import { useStore } from '@/stores/useStore';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useStore();

  const cartTotal = getCartTotal();
  const deliveryFee = cartTotal > 500 ? 0 : 50;
  const grandTotal = cartTotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <Layout>
        <div className="min-h-[70vh] flex items-center justify-center p-4 relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-green-50 rounded-full blur-[120px] -z-10" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-50 rounded-full blur-[100px] -z-10" />
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-lg"
          >
            <div className="bg-white/80 backdrop-blur-xl rounded-[3rem] p-12 text-center border border-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden">
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-green-400 to-emerald-500" />
              
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut" 
                }}
                className="relative mb-8 inline-block"
              >
                <div className="absolute inset-0 bg-green-200 rounded-full blur-3xl opacity-50" />
                <div className="w-32 h-32 bg-gradient-to-br from-green-50 to-emerald-100/50 rounded-full flex items-center justify-center relative shadow-inner border border-white">
                  <ShoppingCart className="w-14 h-14 text-green-600 drop-shadow-sm ml-[-4px]" />
                  {/* Plus badge */}
                  <div className="absolute top-0 right-0 bg-white shadow-lg rounded-full p-2">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Plus className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <h1 className="font-display text-4xl font-bold mb-4 text-slate-800 tracking-tight">Your Cart is Empty</h1>
              <p className="text-slate-500 mb-10 text-lg">Looks like you haven't added anything to your cart yet. Let's fix that!</p>
              
              <Link to="/shop">
                <Button className="w-full sm:w-auto rounded-full px-10 py-6 text-lg bg-green-600 hover:bg-green-700 shadow-xl shadow-green-600/20 transition-all hover:scale-105 active:scale-95 group">
                  <ShoppingBag className="w-5 h-5 mr-3 group-hover:animate-bounce" /> 
                  Explore the Shop
                </Button>
              </Link>

              <div className="mt-8 text-sm text-slate-400 flex items-center justify-center gap-4">
                <div className="flex items-center gap-1.5"><Truck className="w-4 h-4" /> Free Shipping</div>
                <div className="w-1 h-1 bg-slate-300 rounded-full" />
                <div className="flex items-center gap-1.5"><CreditCard className="w-4 h-4" /> Secure Checkout</div>
              </div>
            </div>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Header */}
      <div className="bg-muted/30 py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/shop">
                <Button variant="ghost" size="sm" className="rounded-full">
                  <ArrowLeft className="w-4 h-4 mr-2" /> Continue Shopping
                </Button>
              </Link>
              <h1 className="font-display text-2xl font-bold">Your Cart ({cart.length} items)</h1>
            </div>
            <Button variant="ghost" size="sm" onClick={clearCart} className="text-destructive hover:text-destructive">
              <Trash2 className="w-4 h-4 mr-2" /> Clear Cart
            </Button>
          </div>
        </div>
      </div>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 space-y-4"
            >
              {cart.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="rounded-2xl overflow-hidden">
                    <CardContent className="p-4 md:p-6">
                      <div className="flex flex-col sm:flex-row gap-4">
                        {/* Product Image */}
                        <div className="w-full sm:w-28 h-28 rounded-xl bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              target.nextElementSibling?.classList.remove('hidden');
                            }}
                          />
                          <ShoppingBag className="hidden w-10 h-10 text-muted-foreground/30" />
                        </div>

                        {/* Product Details */}
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <div>
                              <Link to={`/product/${item.id}`}>
                                <h3 className="font-semibold text-lg hover:text-primary transition-colors">
                                  {item.name}
                                </h3>
                              </Link>
                              <p className="text-sm text-muted-foreground capitalize">{item.category}</p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeFromCart(item.id)}
                              className="text-muted-foreground hover:text-destructive -mt-2 -mr-2"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>

                          <div className="flex items-center justify-between mt-4">
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-3">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-9 w-9 rounded-full"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <span className="w-10 text-center font-semibold text-lg">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-9 w-9 rounded-full"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>

                            {/* Price */}
                            <div className="text-right">
                              <p className="text-2xl font-bold text-primary">₹{item.price * item.quantity}</p>
                              {item.quantity > 1 && (
                                <p className="text-xs text-muted-foreground">₹{item.price} each</p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="rounded-2xl sticky top-24">
                <CardContent className="p-6 space-y-6">
                  <h2 className="font-display text-xl font-bold">Order Summary</h2>

                  {/* Price Breakdown */}
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal ({cart.length} items)</span>
                      <span className="font-medium">₹{cartTotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <Truck className="w-4 h-4" /> Delivery
                      </span>
                      <span className={`font-medium ${deliveryFee === 0 ? 'text-green-600' : ''}`}>
                        {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                      </span>
                    </div>
                    {deliveryFee > 0 && (
                      <p className="text-xs text-muted-foreground bg-muted/50 p-2 rounded-lg">
                        💡 Add ₹{500 - cartTotal} more for free delivery
                      </p>
                    )}
                    {deliveryFee === 0 && (
                      <p className="text-xs text-green-600 bg-green-50 p-2 rounded-lg">
                        🎉 You've unlocked free delivery!
                      </p>
                    )}
                  </div>

                  <Separator />

                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-primary">₹{grandTotal}</span>
                  </div>

                  <Button
                    onClick={() => navigate('/checkout')}
                    size="lg"
                    className="w-full rounded-full py-6 text-lg"
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Proceed to Checkout
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    Secure checkout powered by SSL encryption
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Cart;
