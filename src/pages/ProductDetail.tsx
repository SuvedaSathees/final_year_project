import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  ArrowLeft, ShoppingCart, Star, Check, Minus, Plus,
  Leaf, Shield, Truck, Award, Package
} from 'lucide-react';
import { useStore } from '@/stores/useStore';
import { toast } from '@/hooks/use-toast';
import { useState } from 'react';
import { mockProducts } from '@/lib/mock-data';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = mockProducts.find(p => p.id === id);
  const { cart, addToCart, updateQuantity } = useStore();
  const [quantity, setQuantity] = useState(1);

  const cartItem = product ? cart.find(item => item.id === product.id) : null;
  const isInCart = !!cartItem;

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
      toast({
        title: 'Added to Cart! 🛒',
        description: `${quantity}x ${product.name} added to your cart.`,
      });
    }
  };

  const handleBuyNow = () => {
    if (product) {
      if (!isInCart) {
        for (let i = 0; i < quantity; i++) {
          addToCart(product);
        }
      }
      navigate('/checkout');
    }
  };

  if (!product) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center p-8">
            <h1 className="font-display text-3xl font-bold mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-6">The product you're looking for doesn't exist.</p>
            <Link to="/shop">
              <Button className="rounded-full px-6"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop</Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const categoryColors: Record<string, string> = {
    herbs: 'bg-leaf/10 text-leaf',
    seeds: 'bg-gold/10 text-gold',
    fertilizers: 'bg-earth text-primary-foreground',
    tools: 'bg-secondary/10 text-secondary',
  };

  const benefits = [
    { icon: Leaf, text: '100% Organic' },
    { icon: Shield, text: 'Quality Assured' },
    { icon: Truck, text: 'Fast Delivery' },
    { icon: Award, text: 'Certified Products' },
  ];

  const productDetails = {
    description: product.description,
    benefits: product.benefits || [
      'Natural and chemical-free',
      'Ethically sourced',
      'Rich in essential nutrients',
      'Traditional formulation',
      'Lab tested for purity',
    ],
    ingredients: product.ingredients,
    usage: product.usage || (product.category === 'herbs'
      ? 'Take 1-2 teaspoons daily with warm water or as directed by an Ayurvedic practitioner.'
      : product.category === 'seeds'
        ? 'Plant in well-prepared soil during the recommended season. Follow included planting guide for best results.'
        : 'Apply as per instructions on packaging. Best used during the growing season.')
  };

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
            <span>/</span>
            <span className="capitalize">{product.category}</span>
            <span>/</span>
            <span className="text-foreground font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left - Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-muted to-muted-foreground/10 flex items-center justify-center overflow-hidden border border-border/50">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <div className="hidden text-center">
                  <Package className="w-32 h-32 text-muted-foreground/30 mx-auto" />
                  <p className="text-muted-foreground/50 mt-4 text-lg">{product.name}</p>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-muted/50 text-center">
                    <benefit.icon className="w-6 h-6 text-primary" />
                    <span className="text-xs font-medium text-muted-foreground">{benefit.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right - Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <Badge className={`${categoryColors[product.category]} mb-4`}>
                  {product.category}
                </Badge>
                <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">{product.name}</h1>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${i < Math.floor(product.rating)
                          ? 'fill-gold text-gold'
                          : 'text-muted-foreground/30'
                          }`}
                      />
                    ))}
                  </div>
                  <span className="text-muted-foreground">({product.rating} rating)</span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-4xl font-bold text-primary">₹{product.price}</span>
                  <span className="text-lg text-muted-foreground line-through">₹{Math.floor(product.price * 1.3)}</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">23% OFF</Badge>
                </div>

                {product.inStock ? (
                  <Badge className="bg-green-100 text-green-700">✓ In Stock</Badge>
                ) : (
                  <Badge variant="destructive">Out of Stock</Badge>
                )}
              </div>

              <Separator />

              {/* Description */}
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground leading-relaxed">{productDetails.description}</p>
              </div>

              {/* Ingredients */}
              {productDetails.ingredients && (
                <div>
                  <h3 className="font-semibold mb-2">Key Ingredients</h3>
                  <div className="flex flex-wrap gap-2">
                    {productDetails.ingredients.map((ingredient, idx) => (
                      <Badge key={idx} variant="secondary" className="font-normal">
                        {ingredient}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Benefits */}
              <div>
                <h3 className="font-semibold mb-3">Benefits</h3>
                <ul className="space-y-2">
                  {productDetails.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-muted-foreground">
                      <Check className="w-4 h-4 text-green-600" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Usage */}
              <div>
                <h3 className="font-semibold mb-2">How to Use</h3>
                <p className="text-muted-foreground leading-relaxed">{productDetails.usage}</p>
              </div>

              <Separator />

              {/* Quantity Selector */}
              <div className="flex items-center gap-6">
                <span className="font-medium">Quantity:</span>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={!product.inStock}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-12 text-center text-xl font-semibold">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full"
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={!product.inStock}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={isInCart ? () => navigate('/shop') : handleAddToCart}
                  disabled={!product.inStock}
                  variant={isInCart ? "secondary" : "outline"}
                  size="lg"
                  className="flex-1 rounded-full py-6"
                >
                  {isInCart ? (
                    <>
                      <Check className="w-5 h-5 mr-2" />
                      In Cart - View Cart
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Add to Cart
                    </>
                  )}
                </Button>
                <Button
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                  size="lg"
                  className="flex-1 rounded-full py-6 bg-primary hover:bg-primary/90"
                >
                  Buy Now - ₹{product.price * quantity}
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl font-bold mb-8">Related Products</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockProducts
              .filter(p => p.category === product.category && p.id !== product.id)
              .slice(0, 4)
              .map((relatedProduct) => (
                <Link key={relatedProduct.id} to={`/product/${relatedProduct.id}`}>
                  <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer">
                    <CardContent className="p-4">
                      <div className="aspect-square rounded-lg bg-muted flex items-center justify-center mb-4 overflow-hidden">
                        <img
                          src={relatedProduct.image}
                          alt={relatedProduct.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            target.nextElementSibling?.classList.remove('hidden');
                          }}
                        />
                        <Package className="hidden w-12 h-12 text-muted-foreground/30" />
                      </div>
                      <h3 className="font-medium mb-1">{relatedProduct.name}</h3>
                      <p className="text-primary font-bold">₹{relatedProduct.price}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProductDetail;
