"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/features/cart/context/cart-context";
import type { Product } from "@/features/shop/types";

interface AddToCartButtonProps {
  product: Product;
  addToCartLabel: string;
  addedLabel: string;
  outOfStockLabel: string;
  maxStockLabel: string;
}

export function AddToCartButton({
  product,
  addToCartLabel,
  addedLabel,
  outOfStockLabel,
  maxStockLabel,
}: AddToCartButtonProps) {
  const { addItem, getItemQuantity } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const inCartQuantity = getItemQuantity(product.id);
  const reachedMax =
    product.stockQuantity > 0 && inCartQuantity >= product.stockQuantity;
  const isDisabled = !product.inStock || reachedMax;

  function handleClick() {
    if (isDisabled) return;
    addItem(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  }

  let label = addToCartLabel;
  if (!product.inStock) label = outOfStockLabel;
  else if (justAdded) label = addedLabel;
  else if (reachedMax) label = maxStockLabel;

  return (
    <Button
      type="button"
      variant="primary"
      disabled={isDisabled}
      onClick={handleClick}
      className="w-full py-4 text-sm disabled:cursor-not-allowed disabled:opacity-55"
    >
      {justAdded ? (
        <Check className="h-4 w-4" strokeWidth={2} />
      ) : (
        <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
      )}
      {label}
    </Button>
  );
}
