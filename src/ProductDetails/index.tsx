import { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, Alert } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Package } from 'lucide-react-native';

import { styles } from './styles';
import { Button } from '@/components/Button';
import { productsStorage } from '@/storage/productsStorage';
import { confirmAction } from '@/utils/confirmAction';
import { CATEGORY_LABELS, formatCurrency, Product } from '@/types/Product';
import { RootStackParamList } from '@/types/navigation';

type DetailsRouteProp = RouteProp<RootStackParamList, 'ProductDetails'>;
type DetailsNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ProductDetails'
>;

export function ProductDetails() {
  const route = useRoute<DetailsRouteProp>();
  const navigation = useNavigation<DetailsNavigationProp>();
  const { productId, initialProduct } = route.params;

  const [product, setProduct] = useState<Product | undefined>(initialProduct);
  const [loading, setLoading] = useState(!initialProduct);

  useEffect(() => {
    let active = true;

    async function loadProduct() {
      try {
        const found = await productsStorage.getById(productId);
        if (active) {
          setProduct(found);
        }
      } catch (error) {
        console.log(error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      active = false;
    };
  }, [productId]);

  function handleDelete() {
    if (!product) {
      return;
    }

    confirmAction(
      'Remover produto',
      `Deseja remover "${product.name}" do catálogo?`,
      async () => {
        try {
          await productsStorage.remove(product.id);
          navigation.goBack();
        } catch (error) {
          console.log(error);
          Alert.alert('Erro', 'Não foi possível remover o produto.');
        }
      }
    );
  }

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>Carregando produto...</Text>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyTitle}>Produto não encontrado</Text>
        <Text style={styles.emptyText}>
          Este produto pode ter sido removido do catálogo.
        </Text>
        <Button
          title="Voltar ao Catálogo"
          variant="secondary"
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {product.imageUri ? (
        <Image source={{ uri: product.imageUri }} style={styles.image} />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Package size={56} color="#828282" />
          <Text style={styles.placeholderText}>Sem imagem</Text>
        </View>
      )}

      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.name}>{product.name}</Text>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>
              {CATEGORY_LABELS[product.category]}
            </Text>
          </View>
        </View>

        {product.brand ? (
          <Text style={styles.brand}>Marca: {product.brand}</Text>
        ) : null}

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Preço</Text>
            <Text style={styles.priceValue}>{formatCurrency(product.price)}</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Quantidade</Text>
            <Text style={styles.statValue}>{product.quantity}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.descriptionBlock}>
          <Text style={styles.sectionLabel}>Descrição</Text>
          <Text style={styles.description}>
            {product.description || 'Nenhuma descrição informada.'}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Button
          title="Remover Produto"
          variant="danger"
          onPress={handleDelete}
        />
        <Button
          title="Voltar ao Catálogo"
          variant="secondary"
          onPress={() => navigation.goBack()}
        />
      </View>
    </ScrollView>
  );
}
