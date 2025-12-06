import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import type { Category } from "@shared/schema";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link href={`/?category=${category.slug}`}>
      <Card className="group overflow-visible hover-elevate active-elevate-2 cursor-pointer transition-all duration-200" data-testid={`card-category-${category.slug}`}>
        <CardContent className="p-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-t-md">
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-testid={`img-category-${category.slug}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white font-semibold text-lg drop-shadow-lg" data-testid={`text-category-name-${category.slug}`}>
                {category.name}
              </h3>
              {category.description && (
                <p className="text-white/80 text-sm mt-1 line-clamp-2" data-testid={`text-category-desc-${category.slug}`}>
                  {category.description}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
