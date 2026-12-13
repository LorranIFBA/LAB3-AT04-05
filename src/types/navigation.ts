import { Product } from './Product';

export type RootStackParamList = {
  Home: undefined;
  ProductDetails: { productId: string; initialProduct?: Product };
};
