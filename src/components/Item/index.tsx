import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Package, Trash2 } from 'lucide-react-native';

import { styles } from './styles';
import { CATEGORY_LABELS, formatCurrency, Product } from '@/types/Product';

type Props = {
  data: Product;
  onPress: () => void;
  onRemove: () => void;
};

export function Item({ data, onPress, onRemove }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.mainTouchable} activeOpacity={0.75} onPress={onPress}>
        {data.imageUri ? (
          <Image source={{ uri: data.imageUri }} style={styles.thumbnail} />
        ) : (
          <View style={styles.thumbnailPlaceholder}>
            <Package size={24} color="#828282" />
          </View>
        )}

        <View style={styles.content}>
          <View style={styles.topRow}>
            <Text style={styles.name} numberOfLines={1}>
              {data.name}
            </Text>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{CATEGORY_LABELS[data.category]}</Text>
            </View>
          </View>

          {data.brand ? (
            <Text style={styles.brand} numberOfLines={1}>
              {data.brand}
            </Text>
          ) : null}

          <View style={styles.metaRow}>
            <Text style={styles.price}>{formatCurrency(data.price)}</Text>
            <Text style={styles.quantity}>Qtd: {data.quantity}</Text>
          </View>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.removeButton}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        activeOpacity={0.6}
        onPress={onRemove}
        accessibilityRole="button"
        accessibilityLabel={`Remover ${data.name}`}
      >
        <Trash2 size={18} color="#828282" />
      </TouchableOpacity>
    </View>
  );
}
