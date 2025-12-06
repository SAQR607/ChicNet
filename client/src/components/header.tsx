import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, ShoppingCart, User, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { useCart } from "@/lib/cart-context";
import logoImage from "@assets/Gemini_Generated_Image_bsbon2bsbon2bsbo_1765029042303.png";

const categories = [
  { name: "Fashion", slug: "fashion" },
  { name: "Home & Living", slug: "home-living" },
  { name: "Accessories", slug: "accessories" },
  { name: "Electronics", slug: "electronics" },
  { name: "Beauty", slug: "beauty" },
  { name: "Sports", slug: "sports" },
];

interface HeaderProps {
  onCartClick: () => void;
  onSearch: (query: string) => void;
  searchQuery: string;
}

export function Header({ onCartClick, onSearch, searchQuery }: HeaderProps) {
  const [location, navigate] = useLocation();
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(localSearch);
    if (location !== "/") {
      navigate("/");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Main Header */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 h-16">
            {/* Mobile Menu Toggle */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" className="text-primary-foreground" data-testid="button-mobile-menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0">
                <div className="flex flex-col h-full">
                  <div className="p-4 border-b">
                    <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                      <div className="flex items-center gap-2">
                        <img src={logoImage} alt="ChicNest" className="h-10 w-10 rounded-full object-cover" />
                        <span className="font-semibold text-lg">ChicNest</span>
                      </div>
                    </Link>
                  </div>
                  <nav className="flex-1 p-4">
                    <ul className="space-y-2">
                      {categories.map((category) => (
                        <li key={category.slug}>
                          <Link
                            href={`/?category=${category.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <span className="block py-2 px-3 rounded-md hover-elevate active-elevate-2" data-testid={`link-category-mobile-${category.slug}`}>
                              {category.name}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <img src={logoImage} alt="ChicNest" className="h-10 w-10 rounded-full object-cover" data-testid="img-logo" />
              <span className="hidden sm:block font-bold text-xl tracking-tight" data-testid="text-brand-name">ChicNest</span>
            </Link>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-2xl hidden md:flex">
              <div className="relative w-full">
                <Input
                  type="search"
                  placeholder="Search for products..."
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  className="w-full pl-4 pr-12 h-10 rounded-full bg-white dark:bg-background text-foreground border-0"
                  data-testid="input-search"
                />
                <Button
                  type="submit"
                  size="icon"
                  variant="ghost"
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-muted-foreground"
                  data-testid="button-search"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </form>

            {/* Right Actions */}
            <div className="flex items-center gap-1">
              <ThemeToggle />
              
              <Button variant="ghost" size="icon" className="text-primary-foreground hidden sm:flex" data-testid="button-account">
                <User className="h-5 w-5" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="relative text-primary-foreground"
                onClick={onCartClick}
                data-testid="button-cart"
              >
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <Badge
                    variant="secondary"
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                    data-testid="badge-cart-count"
                  >
                    {totalItems > 99 ? "99+" : totalItems}
                  </Badge>
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="md:hidden pb-3">
            <div className="relative w-full">
              <Input
                type="search"
                placeholder="Search for products..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full pl-4 pr-12 h-10 rounded-full bg-white dark:bg-background text-foreground border-0"
                data-testid="input-search-mobile"
              />
              <Button
                type="submit"
                size="icon"
                variant="ghost"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-muted-foreground"
                data-testid="button-search-mobile"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </div>
      </div>

      {/* Category Navigation */}
      <nav className="bg-primary/90 dark:bg-primary/80 text-primary-foreground border-t border-primary-foreground/10 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ul className="flex items-center gap-1 h-10 overflow-x-auto">
            <li>
              <Link href="/">
                <span className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors hover-elevate ${location === "/" && !searchQuery ? "bg-primary-foreground/10" : ""}`} data-testid="link-all-products">
                  All Products
                </span>
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/?category=${category.slug}`}>
                  <span className="px-3 py-1.5 text-sm font-medium rounded-md transition-colors hover-elevate" data-testid={`link-category-${category.slug}`}>
                    {category.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
