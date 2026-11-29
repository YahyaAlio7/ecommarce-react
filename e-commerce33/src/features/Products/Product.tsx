import React from 'react'
import { getProducts } from './api/products.api';

export default async function Product() {
    const response = await getProducts();
  return (
    <div>{response.results} products</div>
  )
}
