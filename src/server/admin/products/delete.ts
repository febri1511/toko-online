'use server';
import { deleteProduct } from '@/server/admin/products/actions';

export async function removeProduct(productId: string) {
  await deleteProduct(productId);
}
