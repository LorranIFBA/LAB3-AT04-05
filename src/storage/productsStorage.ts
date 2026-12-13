import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Directory, File, Paths } from 'expo-file-system';

import { Product } from '@/types/Product';

const PRODUCTS_STORAGE_KEY = '@lab3-at04-05:products';
const IMAGES_DIR_NAME = 'product-images';

function getImagesDirectory(): Directory {
  const dir = new Directory(Paths.document, IMAGES_DIR_NAME);
  if (!dir.exists) {
    dir.create({ intermediates: true, idempotent: true });
  }
  return dir;
}

function getFileExtension(uri: string): string {
  const cleanUri = uri.split('?')[0];
  const lastDot = cleanUri.lastIndexOf('.');
  if (lastDot === -1) {
    return '.jpg';
  }
  const ext = cleanUri.slice(lastDot).toLowerCase();
  return ext.length <= 5 ? ext : '.jpg';
}

async function persistImage(sourceUri: string, productId: string): Promise<string> {
  if (Platform.OS === 'web') {
    return sourceUri;
  }

  try {
    const imagesDir = getImagesDirectory();
    if (sourceUri.startsWith(imagesDir.uri)) {
      return sourceUri;
    }

    const extension = getFileExtension(sourceUri);
    const destination = new File(imagesDir, `${productId}-${Date.now()}${extension}`);
    const source = new File(sourceUri);

    await source.copy(destination);
    return destination.uri;
  } catch (error) {
    console.warn('PRODUCTS_PERSIST_IMAGE:', error);
    return sourceUri;
  }
}

function deleteImageFile(imageUri?: string): void {
  if (Platform.OS === 'web' || !imageUri) {
    return;
  }

  try {
    const file = new File(imageUri);
    if (file.exists) {
      file.delete();
    }
  } catch (error) {
    console.warn('PRODUCTS_DELETE_IMAGE:', error);
  }
}

async function get(): Promise<Product[]> {
  try {
    const raw = await AsyncStorage.getItem(PRODUCTS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Product[]) : [];
  } catch (error) {
    throw new Error('PRODUCTS_GET: ' + String(error));
  }
}

async function getById(id: string): Promise<Product | undefined> {
  const products = await get();
  return products.find((product) => product.id === id);
}

async function save(products: Product[]): Promise<void> {
  try {
    await AsyncStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  } catch (error) {
    throw new Error('PRODUCTS_SAVE: ' + String(error));
  }
}

async function add(product: Product): Promise<Product[]> {
  const products = await get();
  const persistedImageUri = product.imageUri
    ? await persistImage(product.imageUri, product.id)
    : undefined;

  const productToSave: Product = {
    ...product,
    imageUri: persistedImageUri,
  };

  const updatedProducts = [productToSave, ...products];
  await save(updatedProducts);
  return updatedProducts;
}

async function remove(id: string): Promise<Product[]> {
  const products = await get();
  const target = products.find((product) => product.id === id);
  const updatedProducts = products.filter((product) => product.id !== id);

  await save(updatedProducts);
  deleteImageFile(target?.imageUri);

  return updatedProducts;
}

export const productsStorage = {
  get,
  getById,
  save,
  add,
  remove,
};
