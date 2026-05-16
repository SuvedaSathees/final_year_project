import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { mockProducts } from '@/lib/mock-data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, ShoppingBag, ShoppingCart, Star, Check, Package } from 'lucide-react';
import { useStore } from '@/stores/useStore';
import { toast } from '@/hooks/use-toast';
import { Product } from '@/lib/types';

const Shop = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const { cart, addToCart } = useStore();

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
    });
  };

  const isInCart = (productId: string) => cart.some(item => item.id === productId);

  const categoryColors: Record<string, string> = {
    herbs: 'bg-leaf/10 text-leaf',
    seeds: 'bg-gold/10 text-gold',
    fertilizers: 'bg-earth text-primary-foreground',
    tools: 'bg-secondary/10 text-secondary',
  };

  return (
    <Layout>
      <section className="py-12 gradient-nature">
        <div className="container mx-auto px-4 text-center">
          <div className="w-16 h-16 rounded-full gradient-forest mx-auto mb-6 flex items-center justify-center">
            <ShoppingBag className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">AYUSH Shop</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Authentic herbs, seeds, and organic products for sustainable farming
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search products..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="herbs">Herbs</SelectItem>
                  <SelectItem value="seeds">Seeds</SelectItem>
                  <SelectItem value="fertilizers">Fertilizers</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Cart Button */}
            <Button onClick={() => navigate('/cart')} variant="outline" className="relative">
              <ShoppingCart className="w-5 h-5 mr-2" />
              Cart
              {cartItemCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center">
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="group overflow-hidden hover:shadow-elevated transition-all duration-300 h-full flex flex-col">
                  <Link to={`/product/${product.id}`} className="block">
                    <div className="relative aspect-square bg-muted overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          target.nextElementSibling?.classList.remove('hidden');
                        }}
                      />
                      <div className="hidden absolute inset-0 bg-gradient-to-br from-muted to-muted-foreground/10 flex items-center justify-center">
                        <Package className="w-12 h-12 text-muted-foreground/30" />
                      </div>
                      <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium capitalize ${categoryColors[product.category]}`}>
                        {product.category}
                      </div>
                      {!product.inStock && (
                        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center">
                          <span className="px-4 py-2 rounded-full bg-destructive text-destructive-foreground text-sm font-medium">
                            Out of Stock
                          </span>
                        </div>
                      )}
                    </div>
                  </Link>

                  <CardContent className="p-4 flex-1">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${i < Math.floor(product.rating)
                              ? 'fill-gold text-gold'
                              : 'text-muted-foreground/30'
                            }`}
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">({product.rating})</span>
                    </div>

                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {product.description}
                    </p>
                  </CardContent>

                  <CardFooter className="p-4 pt-0">
                    <div className="flex items-center justify-between w-full gap-4">
                      <div>
                        <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                      </div>
                      <Button
                        onClick={(e) => {
                          e.preventDefault();
                          if (isInCart(product.id)) {
                            navigate('/cart');
                          } else {
                            handleAddToCart(product);
                          }
                        }}
                        disabled={!product.inStock}
                        variant={isInCart(product.id) ? 'secondary' : 'default'}
                        size="sm"
                        className="flex-shrink-0"
                      >
                        {isInCart(product.id) ? (
                          <>
                            <Check className="w-4 h-4 mr-1" />
                            In Cart
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-4 h-4 mr-1" />
                            Add
                          </>
                        )}
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Shop;
