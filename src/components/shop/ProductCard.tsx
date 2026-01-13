import { motion } from 'framer-motion';
import { ShoppingCart, Star, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Product } from '@/lib/types';
import { useStore } from '@/stores/useStore';
import { toast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const { addToCart, cart } = useStore();
  const isInCart = cart.some(item => item.id === product.id);

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
    });
  };

  const categoryColors: Record<string, string> = {
    herbs: 'bg-leaf/10 text-leaf',
    seeds: 'bg-gold/10 text-gold',
    fertilizers: 'bg-earth text-primary-foreground',
    tools: 'bg-secondary/10 text-secondary',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="group overflow-hidden hover:shadow-elevated transition-all duration-300 h-full flex flex-col">
        <div className="relative aspect-square bg-muted overflow-hidden">
          {/* Placeholder */}
          <div className="absolute inset-0 bg-gradient-to-br from-muted to-muted-foreground/10 flex items-center justify-center">
            <ShoppingCart className="w-12 h-12 text-muted-foreground/30" />
          </div>

          {/* Category Badge */}
          <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium capitalize ${categoryColors[product.category]}`}>
            {product.category}
          </div>

          {/* Out of Stock Overlay */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center">
              <span className="px-4 py-2 rounded-full bg-destructive text-destructive-foreground text-sm font-medium">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        <CardContent className="p-4 flex-1">
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating)
                    ? 'fill-gold text-gold'
                    : 'text-muted-foreground/30'
                }`}
              />
            ))}
            <span className="text-xs text-muted-foreground ml-1">({product.rating})</span>
          </div>

          <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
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
              onClick={handleAddToCart}
              disabled={!product.inStock}
              variant={isInCart ? 'secondary' : 'default'}
              size="sm"
              className="flex-shrink-0"
            >
              {isInCart ? (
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
  );
};
