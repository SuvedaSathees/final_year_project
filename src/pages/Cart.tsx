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
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center p-8">
            <ShoppingCart className="w-24 h-24 mx-auto text-muted-foreground/30 mb-6" />
            <h1 className="font-display text-3xl font-bold mb-4">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-6">Looks like you haven't added anything yet</p>
            <Link to="/shop">
              <Button className="rounded-full px-8">
                <ShoppingBag className="w-4 h-4 mr-2" /> Start Shopping
              </Button>
            </Link>
          </div>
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
                        <div className="w-full sm:w-28 h-28 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                          <ShoppingBag className="w-10 h-10 text-muted-foreground/30" />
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
