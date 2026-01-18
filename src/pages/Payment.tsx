import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft, CreditCard, Smartphone, Building2, Lock, 
  ShoppingBag, Shield, CheckCircle2
} from 'lucide-react';
import { useStore } from '@/stores/useStore';

interface CheckoutInfo {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  grandTotal: number;
}

const Payment = () => {
  const navigate = useNavigate();
  const { clearCart } = useStore();
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutInfo, setCheckoutInfo] = useState<CheckoutInfo | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('checkoutInfo');
    if (stored) {
      setCheckoutInfo(JSON.parse(stored));
    } else {
      navigate('/checkout');
    }
  }, [navigate]);

  const handlePayment = () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      // Generate order ID
      const orderId = 'ORD' + Date.now().toString().slice(-8);
      
      // Store order info
      localStorage.setItem('orderConfirmation', JSON.stringify({
        orderId,
        ...checkoutInfo,
        paymentMethod,
        orderDate: new Date().toISOString(),
      }));
      
      // Clear cart and checkout info
      clearCart();
      localStorage.removeItem('checkoutInfo');
      
      // Navigate to confirmation
      navigate('/order-confirmation');
    }, 2000);
  };

  if (!checkoutInfo) {
    return null;
  }

  return (
    <Layout>
      {/* Header */}
      <div className="bg-muted/30 py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Link to="/checkout">
              <Button variant="ghost" size="sm" className="rounded-full">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
            </Link>
            <h1 className="font-display text-2xl font-bold">Payment</h1>
          </div>
        </div>
      </div>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {/* Security Badge */}
            <div className="flex items-center justify-center gap-2 mb-8 text-muted-foreground">
              <Shield className="w-5 h-5 text-green-600" />
              <span className="text-sm">Secure Payment - 256-bit SSL Encryption</span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-primary" />
                    Select Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    {/* UPI */}
                    <div className={`flex items-center space-x-4 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                      paymentMethod === 'upi' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                    }`} onClick={() => setPaymentMethod('upi')}>
                      <RadioGroupItem value="upi" id="upi" />
                      <Label htmlFor="upi" className="flex items-center gap-3 cursor-pointer flex-1">
                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                          <Smartphone className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <p className="font-medium">UPI</p>
                          <p className="text-xs text-muted-foreground">Google Pay, PhonePe, Paytm</p>
                        </div>
                      </Label>
                    </div>

                    {/* Card */}
                    <div className={`flex items-center space-x-4 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                      paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                    }`} onClick={() => setPaymentMethod('card')}>
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="flex items-center gap-3 cursor-pointer flex-1">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium">Credit / Debit Card</p>
                          <p className="text-xs text-muted-foreground">Visa, Mastercard, RuPay</p>
                        </div>
                      </Label>
                    </div>

                    {/* Net Banking */}
                    <div className={`flex items-center space-x-4 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                      paymentMethod === 'netbanking' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                    }`} onClick={() => setPaymentMethod('netbanking')}>
                      <RadioGroupItem value="netbanking" id="netbanking" />
                      <Label htmlFor="netbanking" className="flex items-center gap-3 cursor-pointer flex-1">
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                          <Building2 className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium">Net Banking</p>
                          <p className="text-xs text-muted-foreground">All major banks supported</p>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>

                  {/* Payment Details Based on Method */}
                  {paymentMethod === 'upi' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-4 pt-4"
                    >
                      <div>
                        <Label htmlFor="upi-id">UPI ID</Label>
                        <Input id="upi-id" placeholder="yourname@upi" />
                      </div>
                    </motion.div>
                  )}

                  {paymentMethod === 'card' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-4 pt-4"
                    >
                      <div>
                        <Label htmlFor="card-number">Card Number</Label>
                        <Input id="card-number" placeholder="1234 5678 9012 3456" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="expiry">Expiry Date</Label>
                          <Input id="expiry" placeholder="MM/YY" />
                        </div>
                        <div>
                          <Label htmlFor="cvv">CVV</Label>
                          <Input id="cvv" type="password" placeholder="***" maxLength={3} />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="card-name">Name on Card</Label>
                        <Input id="card-name" placeholder="Enter name as on card" />
                      </div>
                    </motion.div>
                  )}

                  {paymentMethod === 'netbanking' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-4 pt-4"
                    >
                      <p className="text-sm text-muted-foreground">
                        You will be redirected to your bank's website to complete the payment.
                      </p>
                    </motion.div>
                  )}

                  <Separator />

                  {/* Order Total */}
                  <div className="flex justify-between items-center text-lg">
                    <span className="font-medium">Amount to Pay</span>
                    <span className="text-2xl font-bold text-primary">₹{checkoutInfo.grandTotal}</span>
                  </div>

                  {/* Pay Button */}
                  <Button
                    onClick={handlePayment}
                    disabled={isProcessing}
                    size="lg"
                    className="w-full rounded-full py-6 text-lg"
                  >
                    {isProcessing ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                      </div>
                    ) : (
                      <>
                        <Lock className="w-5 h-5 mr-2" />
                        Pay ₹{checkoutInfo.grandTotal}
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    By proceeding, you agree to our Terms of Service and Privacy Policy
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

export default Payment;
