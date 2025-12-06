import { Link } from "wouter";
import { Mail, MapPin, Phone, CreditCard, Shield, Truck } from "lucide-react";
import { SiFacebook, SiInstagram, SiX, SiPinterest } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import logoImage from "@assets/Gemini_Generated_Image_bsbon2bsbon2bsbo_1765029042303.png";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Trust Badges */}
      <div className="border-b border-background/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold" data-testid="text-trust-shipping">Free Shipping</h4>
                <p className="text-sm text-background/70">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold" data-testid="text-trust-secure">Secure Payment</h4>
                <p className="text-sm text-background/70">100% secure checkout</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <CreditCard className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold" data-testid="text-trust-returns">Easy Returns</h4>
                <p className="text-sm text-background/70">30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src={logoImage} alt="ChicNest" className="h-10 w-10 rounded-full object-cover" />
              <span className="font-bold text-xl">ChicNest</span>
            </div>
            <p className="text-sm text-background/70 mb-4" data-testid="text-footer-about">
              Curated comfort and style for your everyday life. We bring you premium quality products that combine elegance with functionality.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="text-background/70 hover:text-background" data-testid="link-social-facebook">
                <SiFacebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-background/70 hover:text-background" data-testid="link-social-instagram">
                <SiInstagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-background/70 hover:text-background" data-testid="link-social-twitter">
                <SiX className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-background/70 hover:text-background" data-testid="link-social-pinterest">
                <SiPinterest className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-background/70 hover:text-background transition-colors" data-testid="link-footer-home">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/?category=fashion" className="text-background/70 hover:text-background transition-colors" data-testid="link-footer-fashion">
                  Fashion
                </Link>
              </li>
              <li>
                <Link href="/?category=home-living" className="text-background/70 hover:text-background transition-colors" data-testid="link-footer-home-living">
                  Home & Living
                </Link>
              </li>
              <li>
                <Link href="/?category=accessories" className="text-background/70 hover:text-background transition-colors" data-testid="link-footer-accessories">
                  Accessories
                </Link>
              </li>
              <li>
                <Link href="/?category=electronics" className="text-background/70 hover:text-background transition-colors" data-testid="link-footer-electronics">
                  Electronics
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="link-footer-contact">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="link-footer-faq">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="link-footer-shipping">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="link-footer-returns">
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="link-footer-tracking">
                  Track Order
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-background/70 mb-4">
              Subscribe to get special offers, free giveaways, and exclusive deals.
            </p>
            <form className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-background/10 border-background/20 text-background placeholder:text-background/50"
                data-testid="input-newsletter-email"
              />
              <Button variant="secondary" data-testid="button-newsletter-subscribe">
                Subscribe
              </Button>
            </form>
            <div className="mt-4 space-y-2 text-sm text-background/70">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span data-testid="text-contact-phone">1-800-CHICNEST</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span data-testid="text-contact-email">support@chicnest.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/70">
            <p data-testid="text-copyright">
              2024 ChicNest. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="#" className="hover:text-background transition-colors" data-testid="link-privacy">Privacy Policy</a>
              <a href="#" className="hover:text-background transition-colors" data-testid="link-terms">Terms of Service</a>
              <a href="#" className="hover:text-background transition-colors" data-testid="link-cookies">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
