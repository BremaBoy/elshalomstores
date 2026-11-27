import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getProducts } from "@/products/getProducts";
import { getCategories } from "@/products/getCategories";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ShopSort } from "@/components/shop/ShopSort";
import { ShopFilters } from "@/components/shop/ShopFilters";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    sort?: string;
    new?: string;
    featured?: string;
    minPrice?: string;
    maxPrice?: string;
    rating?: string;
    availability?: string;
    sale?: string;
  }>;
}) {
  const {
    q = "",
    category = "",
    sort = "newest",
    new: newOnly = "",
    featured = "",
    minPrice = "",
    maxPrice = "",
    rating = "",
    availability = "",
    sale = "",
  } = await searchParams;
  const minimumPrice = Number(minPrice);
  const maximumPrice = Number(maxPrice);
  const minimumRating = Number(rating);
  const query = q.trim().toLowerCase();
  const products = await getProducts();
  const categories = await getCategories();
  const matchingCategoryNames = categories
    .filter((category) => category.name.toLowerCase().includes(query))
    .map((category) => category.name.toLowerCase());
  const searchWords = query.split(/\s+/).filter(Boolean);
  const searchedProducts = query
    ? products.filter((product) => {
        const name = product.name.toLowerCase();
        const category = (product.category || "").toLowerCase();
        const description = (product.description || "").toLowerCase();
        const searchableText = `${name} ${description} ${category}`;
        return (
          searchWords.every((word) => searchableText.includes(word)) ||
          matchingCategoryNames.some(
            (categoryName) =>
              category.includes(categoryName) || categoryName.includes(category)
          )
        );
      })
    : products;
  const filteredProducts = searchedProducts.filter((product) => {
    if (newOnly === "true" && !product.isNew) return false;
    if (featured === "true" && (product.rating || 0) < 4.5) return false;
    const price = product.discountPrice ?? product.price;
    if (Number.isFinite(minimumPrice) && minPrice && price < minimumPrice) return false;
    if (Number.isFinite(maximumPrice) && maxPrice && price > maximumPrice) return false;
    if (Number.isFinite(minimumRating) && rating && (product.rating || 0) < minimumRating) return false;
    const stock = product.stock ?? 0;
    if (availability === "in-stock" && stock <= 0) return false;
    if (availability === "low-stock" && (stock <= 0 || stock > 5)) return false;
    if (sale === "true" && !(product.discountPrice && product.discountPrice < product.price)) return false;
    if (!category) return true;
    const productCategory = (product.category || "").toLowerCase();
    const selectedCategory = categories.find(
      (item) => item.id === category || item.slug === category
    );
    if (!selectedCategory) return productCategory === category.toLowerCase();
    return (
      productCategory === selectedCategory.id.toLowerCase() ||
      productCategory === selectedCategory.slug.toLowerCase() ||
      productCategory === selectedCategory.name.toLowerCase()
    );
  });
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const aPrice = a.discountPrice ?? a.price;
    const bPrice = b.discountPrice ?? b.price;
    if (sort === "price-asc") return aPrice - bPrice;
    if (sort === "price-desc") return bPrice - aPrice;
    if (sort === "popular") return (b.rating || 0) - (a.rating || 0);
    return 0;
  });
  return (
    <main className="min-h-screen bg-bg text-text-primary">
      <Header />
      <div className="pt-20">
        <Breadcrumbs items={[{ label: "Shop" }]} />
        
        <section className="py-12">
          <Container>
            <div className="flex flex-col lg:flex-row gap-8">
              <ShopFilters categories={categories} variant="sidebar" />

              {/* Main Content */}
              <div className="flex-grow">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-border">
                  <div>
                    <h1 className="text-2xl font-extrabold mb-1 uppercase tracking-tight">Our Collection</h1>
                    <p className="text-sm text-text-secondary">
                      {query
                        ? `${sortedProducts.length} result${sortedProducts.length === 1 ? "" : "s"} for “${q.trim()}”`
                        : `Showing ${sortedProducts.length} products`}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <ShopFilters categories={categories} variant="mobile" />
                    <ShopSort value={sort} />
                  </div>
                </div>

                {sortedProducts.length > 0 ? (
                  <ProductGrid products={sortedProducts} columns={3} />
                ) : (
                  <div className="flex min-h-80 flex-col items-center justify-center rounded-[2rem] border border-dashed border-border bg-card px-6 text-center">
                    <Search className="h-8 w-8 text-primary" />
                    <h2 className="mt-4 text-xl font-black text-text-primary">
                      No matching products
                    </h2>
                    <p className="mt-2 max-w-md text-sm text-text-secondary">
                      Try another product name or category, or clear the search to browse everything.
                    </p>
                    <Link href="/shop" className="mt-6">
                      <Button>Clear Search</Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </Container>
        </section>
      </div>
      <Footer />
    </main>
  );
}
