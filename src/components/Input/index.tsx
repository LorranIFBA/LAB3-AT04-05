import { View, TextInput, TextInputProps } from 'react-native';
import { ReactNode } from 'react';

import { styles } from './styles';

type Props = TextInputProps & {
  leftIcon?: ReactNode;
};

export function Input({ leftIcon, style, multiline, ...rest }: Props) {
  return (
    <View style={[styles.wrapper, multiline && styles.multilineWrapper]}>
      {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
      <TextInput
        style={[
          styles.input,
          multiline && styles.multilineInput,
          style,
        ]}
        placeholderTextColor="#74798B"
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        {...rest}
      />
    </View>
  );
}
