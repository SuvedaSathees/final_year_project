import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { 
  CheckCircle2, Package, Truck, ShoppingBag, 
  Home, Calendar, MapPin, CreditCard
} from 'lucide-react';

interface OrderInfo {
  orderId: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  grandTotal: number;
  paymentMethod: string;
  orderDate: string;
  cartItems: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
  }>;
}

const OrderConfirmation = () => {
  const navigate = useNavigate();
  const [orderInfo, setOrderInfo] = useState<OrderInfo | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('orderConfirmation');
    if (stored) {
      setOrderInfo(JSON.parse(stored));
    } else {
      navigate('/shop');
    }
  }, [navigate]);

  if (!orderInfo) {
    return null;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 5);

  return (
    <Layout>
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {/* Success Animation */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="text-center mb-8"
            >
              <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-14 h-14 text-green-600" />
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-display text-3xl md:text-4xl font-bold text-green-600 mb-3"
              >
                Payment Successful!
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-muted-foreground text-lg"
              >
                Thank you for your order, {orderInfo.fullName.split(' ')[0]}!
              </motion.p>
            </motion.div>

            {/* Order Details Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="rounded-2xl overflow-hidden">
                {/* Order ID Header */}
                <div className="bg-primary/10 p-6 text-center">
                  <p className="text-sm text-muted-foreground mb-1">Order ID</p>
                  <p className="text-2xl font-bold font-mono text-primary">{orderInfo.orderId}</p>
                </div>

                <CardContent className="p-6 space-y-6">
                  {/* Order Items */}
                  <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-4">
                      <Package className="w-5 h-5 text-primary" />
                      Order Items
                    </h3>
                    <div className="space-y-3">
                      {orderInfo.cartItems.map((item) => (
                        <div key={item.id} className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                            <ShoppingBag className="w-5 h-5 text-muted-foreground/50" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                          </div>
                          <p className="font-medium">₹{item.price * item.quantity}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Delivery Address */}
                  <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      Delivery Address
                    </h3>
                    <div className="bg-muted/50 rounded-xl p-4">
                      <p className="font-medium">{orderInfo.fullName}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {orderInfo.address}<br />
                        {orderInfo.city}, {orderInfo.state} - {orderInfo.pincode}
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        📞 {orderInfo.phone}
                      </p>
                    </div>
                  </div>

                  <Separator />

                  {/* Payment & Delivery Info */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-muted/50 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <CreditCard className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium">Payment Method</span>
                      </div>
                      <p className="text-muted-foreground capitalize">{orderInfo.paymentMethod}</p>
                    </div>
                    <div className="bg-muted/50 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium">Order Date</span>
                      </div>
                      <p className="text-muted-foreground">{formatDate(orderInfo.orderDate)}</p>
                    </div>
                  </div>

                  {/* Estimated Delivery */}
                  <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                    <div className="flex items-center gap-3">
                      <Truck className="w-6 h-6 text-green-600" />
                      <div>
                        <p className="font-medium text-green-800">Estimated Delivery</p>
                        <p className="text-sm text-green-600">
                          {estimatedDelivery.toLocaleDateString('en-IN', {
                            weekday: 'long',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Total */}
                  <div className="flex justify-between items-center text-lg">
                    <span className="font-semibold">Total Paid</span>
                    <span className="text-2xl font-bold text-primary">₹{orderInfo.grandTotal}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 mt-8"
            >
              <Link to="/shop" className="flex-1">
                <Button variant="outline" size="lg" className="w-full rounded-full">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Continue Shopping
                </Button>
              </Link>
              <Link to="/" className="flex-1">
                <Button size="lg" className="w-full rounded-full">
                  <Home className="w-5 h-5 mr-2" />
                  Back to Home
                </Button>
              </Link>
            </motion.div>

            {/* Confirmation Email */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-center text-sm text-muted-foreground mt-8"
            >
              A confirmation email has been sent to <strong>{orderInfo.email}</strong>
            </motion.p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default OrderConfirmation;
