import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F4F6FB', // soft lavender-gray
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 25,
    color: '#2E2E5D', // deep purple-blue
    letterSpacing: 1,
  },

  button: {
    backgroundColor: '#6C63FF', // violet tone
    paddingVertical: 16,
    borderRadius: 14,
    width: '90%',
    alignItems: 'center',
    marginVertical: 12,
    shadowColor: '#6C63FF',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 17,
    letterSpacing: 0.5,
  },

  input: {
    width: '100%',
    borderWidth: 1.2,
    borderColor: '#D1D5FF',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 18,
    backgroundColor: '#FFFFFF',
    fontSize: 15,
    color: '#333',
  },
});