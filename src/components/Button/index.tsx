import { TouchableOpacity, TouchableOpacityProps, Text } from 'react-native';

import { styles } from './styles';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

type Props = TouchableOpacityProps & {
  title: string;
  variant?: ButtonVariant;
};

export function Button({
  title,
  variant = 'primary',
  style,
  activeOpacity = 0.8,
  ...rest
}: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        variant === 'secondary' && styles.secondaryContainer,
        variant === 'danger' && styles.dangerContainer,
        style,
      ]}
      activeOpacity={activeOpacity}
      {...rest}
    >
      <Text
        style={[
          styles.text,
          variant === 'secondary' && styles.secondaryText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}
