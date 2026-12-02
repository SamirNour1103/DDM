import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#0A0A12',
  },
  titulo: {
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 10,
    color: '#FCEE0A',
    textTransform: 'uppercase',
    letterSpacing: 2,
    textShadowColor: '#FF003C',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
  },
  email: {
    fontSize: 15,
    color: '#00F0FF',
    marginBottom: 30,
    letterSpacing: 1.5,
    fontWeight: 'bold',
  },
  botaoContainer: {
    width: '80%',
    marginBottom: 15,
    backgroundColor: '#FCEE0A',
    borderRadius: 0,
    borderRightWidth: 4,
    borderBottomWidth: 4,
    borderColor: '#FF003C',
  },
});