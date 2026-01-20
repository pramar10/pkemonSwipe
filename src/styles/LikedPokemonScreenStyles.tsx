import { Platform, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    lineHeight: 32,
    fontWeight: Platform.select({ ios: '700', android: '700', default: '700' }),
    color: '#111111',
    flexShrink: 1,
  },
  heart: {
    fontSize: 26,
    marginLeft: 10,
    marginTop: 2,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 24,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  card: {
    backgroundColor: '#E9EEF2',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#1C1C1C',
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: 'center',
    ...(Platform.OS === 'ios'
      ? {
          shadowColor: '#000',
          shadowOpacity: 0.12,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 6 },
        }
      : {
          elevation: 3,
        }),
  },
  imageWrap: {
    height: 120,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  image: {
    height: 120,
    width: '100%',
  },
  imagePlaceholder: {
    height: 90,
    width: 90,
    borderRadius: 16,
    backgroundColor: '#D7DEE4',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#1C1C1C',
  },
  emptyWrap: {
    flex: 1,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111111',
  },
  emptySub: {
    marginTop: 8,
    fontSize: 14,
    opacity: 0.75,
    textAlign: 'center',
    color: '#111111',
  },
  topHeader:{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
          marginLeft: 10,
        }
});