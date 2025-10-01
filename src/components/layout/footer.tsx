import Link from 'next/link';
import { Button } from '../ui/button';

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-bold text-lg mb-2 font-headline">ChicStream</h3>
            <p className="text-sm">Sophisticated & elegant clothing for the modern individual.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Shop</h4>
            <ul className="space-y-1 text-sm">
              <li><Link href="#" className="hover:text-primary transition-colors">Dresses</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Tops</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Bottoms</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Outerwear</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">About</h4>
            <ul className="space-y-1 text-sm">
              <li><Link href="#" className="hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">FAQs</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Follow Us</h4>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon" asChild><Link href="#">IG</Link></Button>
              <Button variant="ghost" size="icon" asChild><Link href="#">FB</Link></Button>
              <Button variant="ghost" size="icon" asChild><Link href="#">PI</Link></Button>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-muted-foreground/20 pt-6 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} ChicStream. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
