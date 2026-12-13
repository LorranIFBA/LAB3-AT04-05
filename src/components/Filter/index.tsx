import { TouchableOpacity, TouchableOpacityProps, Text } from 'react-native';

import { styles } from './styles';

type Props = TouchableOpacityProps & {
  label: string;
  isActive: boolean;
};

export function Filter({ label, isActive, style, ...rest }: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        isActive ? styles.activeContainer : styles.inactiveContainer,
        style,
      ]}
      activeOpacity={0.75}
      {...rest}
    >
      <Text style={[styles.title, isActive && styles.activeTitle]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}
