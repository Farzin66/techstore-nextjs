import { Product } from "@/types/products/products";
import { ProductResponse } from "@/types/products/products-response";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
export async function getProducts(
  search?: string,
  category?: string,
  minPrice?: string,
  maxPrice?: string,
  sort?: string,
  page?: number,
  limit?: number,
) {
  const params = new URLSearchParams();

if (search?.trim()) params.set("search", search.trim());
if (category?.trim()) params.set("category", category.trim());
if (minPrice?.trim()) params.set("minPrice", minPrice.trim());
if (maxPrice?.trim()) params.set("maxPrice", maxPrice.trim());
if (sort?.trim()) params.set("sort", sort.trim());

  if (page !== undefined && page > 1) {
    params.set("page", page.toString());
  }

  if (limit !== undefined) {
    params.set("limit", limit.toString());
  }

  const url = `${API_URL}/api/products?${params.toString()}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Error fetching data: ${response.status} ${response.statusText}`,
    );
  }

  const data: ProductResponse = await response.json();
  return data;
}

export async function getProductById(id: string) {
  const response = await fetch(`${API_URL}/api/products/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Error fetching data: ${response.status} ${response.statusText}`,
    );
  }

  const product: Product = await response.json();
  return product;
}
