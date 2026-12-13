import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  activeContainer: {
    backgroundColor: '#2C46B1',
    borderColor: '#2C46B1',
  },
  inactiveContainer: {
    backgroundColor: '#FFFFFF',
    borderColor: '#C3C5CB',
  },
  title: {
    fontSize: 12,
    fontWeight: '600',
    color: '#525768',
  },
  activeTitle: {
    color: '#FFFFFF',
  },
});
