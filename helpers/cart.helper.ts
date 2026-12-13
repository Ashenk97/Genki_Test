import type { ProductDetailsPage } from '@pages/ProductDetailsPage';
import { PRODUCT_DATA } from '@data/products.data';
import { DUAL_COLOR_PRODUCT } from '@data/pdp-variants.data';

export type AddToCartOptions = {
  color?: string;
  size?: string;
  quantity?: number;
};

/**
 * Stateless cart setup helper — keeps specs free of product-selection details.
 */
export type AddedVariant = {
  color: string;
  size: string;
};

export async function addProductToCart(
  productDetailsPage: ProductDetailsPage,
  path: string,
  options: AddToCartOptions = {},
): Promise<AddedVariant> {
  await productDetailsPage.open(path);
  const variant = await productDetailsPage.purchasableVariant({
    color: options.color,
    size: options.size,
    minimum: options.quantity ?? 1,
  });
  await productDetailsPage.selectColor(variant.color);
  await productDetailsPage.selectSize(variant.size);
  if (options.quantity && options.quantity > 1) {
    await productDetailsPage.setQuantity(options.quantity);
  }
  await productDetailsPage.addToCart();
  await productDetailsPage.expectAddedToCart();
  return variant;
}

export async function addSampleProductToCart(
  productDetailsPage: ProductDetailsPage,
  options: AddToCartOptions = {},
): Promise<AddedVariant> {
  return addProductToCart(productDetailsPage, PRODUCT_DATA.samplePath, {
    color: PRODUCT_DATA.sampleColor,
    ...options,
  });
}

export async function addSecondaryProductToCart(
  productDetailsPage: ProductDetailsPage,
  options: AddToCartOptions = {},
): Promise<AddedVariant> {
  return addProductToCart(productDetailsPage, PRODUCT_DATA.secondaryPath, {
    color: PRODUCT_DATA.secondaryColor,
    ...options,
  });
}

export async function addColorVariantToCart(
  productDetailsPage: ProductDetailsPage,
  options: AddToCartOptions = {},
): Promise<void> {
  await addProductToCart(productDetailsPage, DUAL_COLOR_PRODUCT.path, {
    color: options.color ?? PRODUCT_DATA.colorVariantColor,
    size: options.size ?? PRODUCT_DATA.colorVariantSize,
    quantity: options.quantity,
  });
}
