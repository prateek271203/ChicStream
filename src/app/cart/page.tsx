'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X, Minus, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, cartCount, totalPrice } = useCart();

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-8 font-headline">Your Shopping Cart</h1>
      {cartCount === 0 ? (
        <Card>
            <CardContent className="p-12 text-center">
                <p className="text-muted-foreground mb-4">Your cart is empty.</p>
                <Button asChild>
                    <Link href="/">Continue Shopping</Link>
                </Button>
            </CardContent>
        </Card>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(item => (
              <Card key={`${item.product.id}-${item.size}`} className="flex items-center p-4">
                <Image
                  src={item.product.images[0].url}
                  alt={item.product.name}
                  width={100}
                  height={133}
                  className="rounded-md object-cover"
                />
                <div className="ml-4 flex-grow">
                  <Link href={`/product/${item.product.id}`} className="font-semibold hover:text-primary transition-colors">{item.product.name}</Link>
                  <p className="text-sm text-muted-foreground">Size: {item.size}</p>
                  <p className="text-sm text-primary font-medium">${item.product.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}>
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Input readOnly value={item.quantity} className="h-8 w-12 text-center" />
                   <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                 <Button variant="ghost" size="icon" className="ml-4" onClick={() => removeFromCart(item.product.id, item.size)}>
                  <X className="h-5 w-5" />
                </Button>
              </Card>
            ))}
          </div>

          <Card className="lg:col-span-1 sticky top-24">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal ({cartCount} items)</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button size="lg" className="w-full">Proceed to Checkout</Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  );
}
