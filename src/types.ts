/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ColorSwatch {
  name: string;
  hex: string;
  isOrange?: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'apparel' | 'bags' | 'accessories';
  price: number;
  primaryImage: string;
  hoverImage?: string;
  secondaryImages: string[];
  swatches: ColorSwatch[];
  sizes: string[];
  tag?: ' runway exclusive ' | ' highly limited ' | ' capsule collection ' | ' organic fiber ';
  story: string;
  materials: {
    composition: string;
    origin: string;
    sustainability: string;
  };
  highlights: string[];
}

export interface CartItem {
  id: string; // unique key combining productId, color name, size
  product: Product;
  selectedColor: ColorSwatch;
  selectedSize: string;
  quantity: number;
}

export interface Outfit {
  coat?: Product;
  inner?: Product;
  pants?: Product;
  bag?: Product;
  accessory?: Product;
}

export interface OrderState {
  step: 'details' | 'gifting' | 'processing' | 'success';
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
  giftNoteEnabled: boolean;
  giftNoteText: string;
  signaturePackaging: 'none' | 'orange_box' | 'dust_bag';
  loading: boolean;
  orderNumber?: string;
}
