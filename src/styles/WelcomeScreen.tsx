import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardBase: {
    width: "85%",
    borderRadius: 28,
    backgroundColor: '#EDEFF1',
  },
  cardShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },
  cardBack2: {
    height: 320,
    bottom: 46,
  },
  cardBack1: {
    height: 320,
    bottom: 36,
  },
  cardFront: {
    height: 320,
    bottom: 26,
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 20,
  },

  heartWrapper: {
    position: 'absolute',
    top: 18,
    right: 20,
  },
  heartCircle: {
    width: 40,
    height: 40,
    borderRadius: 28,
    backgroundColor: '#FF7EB8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartText: {
    color: '#FFFFFF',
    fontSize: 16,
  },

  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: 40,
    paddingBottom: 4,
  },

  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 24,
    color: '#222222',
    fontWeight: '700',
  },

  instructions: {
    alignItems: 'center',
    gap: 8,
  },
  instructionText: {
    fontSize: 16,
    color: '#333333',
  },

  buttonWrapper: {
    marginTop: 24,
  },
  button: {
    backgroundColor: '#6EDB63',
    borderRadius: 18,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2C8B2A',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#114011',
  },
});
