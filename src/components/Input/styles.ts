import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    minHeight: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C3C5CB',
    paddingHorizontal: 14,
  },
  multilineWrapper: {
    minHeight: 84,
    alignItems: 'flex-start',
    paddingVertical: 10,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#1E1E1E',
    paddingVertical: 0,
  },
  multilineInput: {
    minHeight: 62,
  },
});
