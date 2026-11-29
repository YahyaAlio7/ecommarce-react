import { ProductsResponse } from "../interfaces/products.interface";

export async function getProducts(): Promise<ProductsResponse> {
try{
      const response = await fetch(`${process.env.public_api}/products`, {
    cache: "no-cache",
  });
  if (!response.ok)
    throw new Error(`Route API request failed (${response.status})`);
    return response.json();
}
catch (error) {
throw error;
}

}
