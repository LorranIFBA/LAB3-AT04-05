import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  pickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#2C46B1',
    backgroundColor: '#F4F6FD',
  },
  pickerText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2C46B1',
  },
  previewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C3C5CB',
    padding: 8,
  },
  preview: {
    width: 64,
    height: 48,
    borderRadius: 6,
    backgroundColor: '#F0F2F5',
  },
  removeBadge: {
    position: 'absolute',
    top: 2,
    left: 60,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#C62828',
    alignItems: 'center',
    justifyContent: 'center',
  },
  changeButton: {
    flex: 1,
    alignItems: 'flex-start',
    paddingLeft: 8,
  },
  changeButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2C46B1',
  },
});
