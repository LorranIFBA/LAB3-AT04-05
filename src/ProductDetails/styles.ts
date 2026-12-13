import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F4F8',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
    gap: 16,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: '#F2F4F8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 10,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E1E1E',
  },
  emptyText: {
    fontSize: 14,
    color: '#74798B',
    textAlign: 'center',
  },
  backButton: {
    marginTop: 8,
    minWidth: 200,
  },
  image: {
    width: '100%',
    height: 240,
    borderRadius: 12,
    backgroundColor: '#E4E6EC',
  },
  imagePlaceholder: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    backgroundColor: '#E8ECF8',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  placeholderText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#74798B',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E4E6EC',
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  name: {
    flex: 1,
    fontSize: 22,
    fontWeight: '700',
    color: '#1E1E1E',
  },
  categoryBadge: {
    backgroundColor: '#E8ECF8',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2C46B1',
  },
  brand: {
    fontSize: 14,
    fontWeight: '500',
    color: '#525768',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#F4F6FD',
    borderRadius: 8,
    padding: 12,
    gap: 4,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#74798B',
  },
  priceValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2C46B1',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E1E1E',
  },
  divider: {
    height: 1,
    backgroundColor: '#E4E6EC',
  },
  descriptionBlock: {
    gap: 6,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#525768',
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: '#1E1E1E',
  },
  actions: {
    gap: 10,
  },
});
