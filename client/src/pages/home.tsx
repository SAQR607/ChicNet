import { useMemo } from "react";
import { useSearch } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { HeroSection } from "@/components/hero-section";
import { ProductGrid } from "@/components/product-grid";
import { CategoryCard } from "@/components/category-card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { X } from "lucide-react";
import type { Product, Category } from "@shared/schema";

interface HomeProps {
  searchQuery: string;
}

export default function Home({ searchQuery }: HomeProps) {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const categoryFilter = params.get("category");

  const productsQueryKey = useMemo(() => {
    if (searchQuery) {
      return ["/api/products", { search: searchQuery }];
    }
    if (categoryFilter) {
      return ["/api/products", { category: categoryFilter }];
    }
    return ["/api/products"];
  }, [searchQuery, categoryFilter]);

  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: productsQueryKey,
  });

  const { data: featuredProducts = [], isLoading: featuredLoading } = useQuery<Product[]>({
    queryKey: ["/api/products", { featured: "true" }],
  });

  const { data: categories = [], isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const showHero = !categoryFilter && !searchQuery;
  const showCategories = !categoryFilter && !searchQuery;

  const categoryName = categoryFilter
    ? categories.find((c) => c.slug === categoryFilter)?.name
    : null;

  return (
    <div className="min-h-screen">
      {showHero && <HeroSection />}

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12 space-y-12">
        {(categoryFilter || searchQuery) && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground">Filters:</span>
            {categoryFilter && (
              <Badge variant="secondary" className="gap-1">
                {categoryName || categoryFilter}
                <a href="/" className="ml-1" data-testid="button-clear-category">
                  <X className="h-3 w-3" />
                </a>
              </Badge>
            )}
            {searchQuery && (
              <Badge variant="secondary" className="gap-1" data-testid="badge-search-query">
                Search: "{searchQuery}"
              </Badge>
            )}
          </div>
        )}

        {showCategories && (
          <section>
            <h2 className="text-2xl font-bold mb-6" data-testid="text-categories-title">Shop by Category</h2>
            {categoriesLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="aspect-[3/2] rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {categories.map((category) => (
                  <CategoryCard key={category.id} category={category} />
                ))}
              </div>
            )}
          </section>
        )}

        {showHero && (
          <section>
            <ProductGrid
              products={featuredProducts}
              title="Featured Products"
              isLoading={featuredLoading}
            />
          </section>
        )}

        <section>
          <ProductGrid
            products={products}
            title={
              categoryFilter
                ? categoryName || "Products"
                : searchQuery
                ? `Search Results for "${searchQuery}"`
                : "All Products"
            }
            isLoading={productsLoading}
          />
        </section>
      </div>
    </div>
  );
}
