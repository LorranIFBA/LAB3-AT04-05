import { View, Text, TouchableOpacity, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { ImagePlus, X } from 'lucide-react-native';

import { styles } from './styles';

type Props = {
  imageUri?: string;
  onChangeImage: (uri?: string) => void;
};

export function ImagePickerField({ imageUri, onChangeImage }: Props) {
  async function handlePickImage() {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permissão necessária',
          'Permita o acesso à galeria para selecionar uma imagem do produto.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.75,
      });

      if (!result.canceled && result.assets.length > 0) {
        onChangeImage(result.assets[0].uri);
      }
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível selecionar a imagem.');
    }
  }

  return (
    <View style={styles.container}>
      {imageUri ? (
        <View style={styles.previewContainer}>
          <Image source={{ uri: imageUri }} style={styles.preview} />
          <TouchableOpacity
            style={styles.removeBadge}
            onPress={() => onChangeImage(undefined)}
          >
            <X size={16} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.changeButton} onPress={handlePickImage}>
            <Text style={styles.changeButtonText}>Trocar imagem</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.pickerButton} onPress={handlePickImage}>
          <ImagePlus size={20} color="#2C46B1" />
          <Text style={styles.pickerText}>Adicionar imagem (opcional)</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
