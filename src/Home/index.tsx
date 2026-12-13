import { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Search } from 'lucide-react-native';

import { styles } from './styles';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Filter } from '@/components/Filter';
import { Item } from '@/components/Item';
import { ImagePickerField } from '@/components/ImagePickerField';
import { productsStorage } from '@/storage/productsStorage';
import { confirmAction } from '@/utils/confirmAction';
import {
  CATEGORY_LABELS,
  CategoryFilterValue,
  PRODUCT_CATEGORIES,
  Product,
  ProductCategory,
} from '@/types/Product';
import { RootStackParamList } from '@/types/navigation';

type HomeNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export function Home() {
  const navigation = useNavigation<HomeNavigationProp>();

  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [description, setDescription] = useState('');
  const [priceText, setPriceText] = useState('');
  const [quantityText, setQuantityText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(null);
  const [imageUri, setImageUri] = useState<string | undefined>(undefined);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<CategoryFilterValue>('all');

  async function loadProducts() {
    try {
      const stored = await productsStorage.get();
      setProducts(stored);
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível carregar os produtos.');
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadProducts();
    }, [])
  );

  function resetForm() {
    setName('');
    setBrand('');
    setDescription('');
    setPriceText('');
    setQuantityText('');
    setSelectedCategory(null);
    setImageUri(undefined);
  }

  async function handleAddProduct() {
    const trimmedName = name.trim();
    if (!trimmedName) {
      return Alert.alert('Validação', 'Informe o nome do produto.');
    }

    if (!selectedCategory) {
      return Alert.alert('Validação', 'Selecione uma categoria para o produto.');
    }

    const trimmedQuantity = quantityText.trim();
    if (!/^\d+$/.test(trimmedQuantity)) {
      return Alert.alert(
        'Validação',
        'Informe uma quantidade válida (número inteiro igual ou maior que zero).'
      );
    }
    const parsedQuantity = Number(trimmedQuantity);

    const normalizedPrice = priceText.trim().replace(',', '.');
    const parsedPrice = Number(normalizedPrice);
    if (!normalizedPrice || Number.isNaN(parsedPrice) || parsedPrice < 0) {
      return Alert.alert(
        'Validação',
        'Informe um preço válido (número igual ou maior que zero).'
      );
    }

    const newProduct: Product = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: trimmedName,
      category: selectedCategory,
      quantity: parsedQuantity,
      price: parsedPrice,
      description: description.trim(),
      brand: brand.trim() || undefined,
      imageUri,
    };

    try {
      const updated = await productsStorage.add(newProduct);
      setProducts(updated);
      resetForm();
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível salvar o produto.');
    }
  }

  function handleRemoveProduct(product: Product) {
    confirmAction(
      'Remover produto',
      `Deseja remover "${product.name}" do catálogo?`,
      async () => {
        try {
          const updated = await productsStorage.remove(product.id);
          setProducts(updated);
        } catch (error) {
          console.log(error);
          Alert.alert('Erro', 'Não foi possível remover o produto.');
        }
      }
    );
  }

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        activeFilter === 'all' || product.category === activeFilter;
      const matchesName =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesName;
    });
  }, [products, searchQuery, activeFilter]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 || activeFilter !== 'all';

  const listHeader = (
    <View style={styles.headerContainer}>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Cadastrar Produto</Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Nome *</Text>
          <Input
            placeholder="Ex: Teclado mecânico"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.fieldGroup, styles.halfField]}>
            <Text style={styles.label}>Preço (R$) *</Text>
            <Input
              placeholder="0,00"
              keyboardType="decimal-pad"
              value={priceText}
              onChangeText={setPriceText}
            />
          </View>

          <View style={[styles.fieldGroup, styles.halfField]}>
            <Text style={styles.label}>Quantidade *</Text>
            <Input
              placeholder="0"
              keyboardType="number-pad"
              value={quantityText}
              onChangeText={setQuantityText}
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Categoria *</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}
          >
            {PRODUCT_CATEGORIES.map((category) => (
              <Filter
                key={category}
                label={CATEGORY_LABELS[category]}
                isActive={selectedCategory === category}
                onPress={() => setSelectedCategory(category)}
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Marca (opcional)</Text>
          <Input
            placeholder="Ex: Logitech"
            value={brand}
            onChangeText={setBrand}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Descrição (opcional)</Text>
          <Input
            placeholder="Detalhes adicionais sobre o produto"
            value={description}
            onChangeText={setDescription}
            multiline
          />
        </View>

        <ImagePickerField imageUri={imageUri} onChangeImage={setImageUri} />

        <Button title="Adicionar Produto" onPress={handleAddProduct} />
      </View>

      <View style={styles.catalogHeader}>
        <View style={styles.catalogTitleRow}>
          <Text style={styles.sectionTitle}>Catálogo</Text>
          <Text style={styles.countText}>
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'produto' : 'produtos'}
          </Text>
        </View>

        <Input
          placeholder="Buscar produto por nome..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          leftIcon={<Search size={18} color="#74798B" />}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          <Filter
            label="Todos"
            isActive={activeFilter === 'all'}
            onPress={() => setActiveFilter('all')}
          />
          {PRODUCT_CATEGORIES.map((category) => (
            <Filter
              key={category}
              label={CATEGORY_LABELS[category]}
              isActive={activeFilter === category}
              onPress={() => setActiveFilter(category)}
            />
          ))}
        </ScrollView>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Item
            data={item}
            onPress={() =>
              navigation.navigate('ProductDetails', {
                productId: item.id,
                initialProduct: item,
              })
            }
            onRemove={() => handleRemoveProduct(item)}
          />
        )}
        ListHeaderComponent={listHeader}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>
              {products.length === 0
                ? 'Nenhum produto cadastrado'
                : 'Nenhum produto encontrado'}
            </Text>
            <Text style={styles.emptySubtitle}>
              {products.length === 0
                ? 'Use o formulário acima para registrar seu primeiro produto.'
                : hasActiveFilters
                  ? 'Tente ajustar a busca ou o filtro de categoria.'
                  : ''}
            </Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
    </KeyboardAvoidingView>
  );
}
