import { View, Text, Image, StyleSheet } from 'react-native';

export default function Card({ titulo, descricao, imagem }) {
  return (
    <View style={styles.card}>
      <Image source={imagem} style={styles.imagem} />

      {}
      <View style={styles.caixaTexto}>
        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={styles.descricao}>{descricao}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '90%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,          
    overflow: 'hidden',        
    marginVertical: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  imagem: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',     
  },
  caixaTexto: {
    padding: 16,
    backgroundColor: '#F9F9F9',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 6,
  },
  descricao: {
    fontSize: 14,
    color: '#555555',
    lineHeight: 20,
  },
});