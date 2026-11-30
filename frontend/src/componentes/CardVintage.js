// components/CardTalento.jsx
import { View, Text, Image, StyleSheet, Platform } from 'react-native';

const FONTE_VINTAGE = Platform.select({
  ios: 'Georgia',
  android: 'serif',
});

export default function CardVintage({
  kanji,
  nome,
  tipo,
  requisitos,
  descricao,
  imagem,
}) {
  return (
    <View style={styles.cardExterno}>
      <View style={styles.cardInterno}>
        {/* Kanji em negrito acima da imagem */}
        <Text style={styles.kanji}>{kanji}</Text>

        {/* Moldura vintage ao redor da foto em proporção menor */}
        <View style={styles.molduraImagem}>
          <Image source={imagem} style={styles.imagem}/>
        </View>

        {/* Informações separadas em linhas (mesma ordem do SQL) */}
        <View style={styles.tabelaInfo}>
          {/* Linha 1: Nome da habilidade */}
          <View style={styles.linha}>
            <Text style={styles.label}>Habilidade</Text>
            <Text style={styles.valorDestaque}>{nome}</Text>
          </View>

          {/* Linha 2: Tipo */}
          <View style={styles.linha}>
            <Text style={styles.label}>Tipo</Text>
            <Text style={styles.valor}>{tipo}</Text>
          </View>

          {/* Linha 3: Requisitos */}
          <View style={styles.linha}>
            <Text style={styles.label}>Requisitos</Text>
            <Text style={styles.valor}>{requisitos}</Text>
          </View>

          {/* Linha 4: Descrição (sem borda inferior) */}
          <View style={[styles.linha, styles.ultimaLinha]}>
            <Text style={styles.label}>Descrição</Text>
            <Text style={styles.valorDescricao}>{descricao}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardExterno: {
    width: '90%',
    backgroundColor: '#EFE3C8', // Tom de papel envelhecido
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#4A3525',     
    padding: 6,                 
    marginVertical: 12,
    // Sombra sutil
    elevation: 4,
    shadowColor: '#2B1B12',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  cardInterno: {
    borderWidth: 1,
    borderColor: '#9C8262',     
    borderRadius: 6,
    padding: 14,
    alignItems: 'center',
  },
  kanji: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2B1B12',
    letterSpacing: 6,
    marginBottom: 10,
    textAlign: 'center',
  },
  molduraImagem: {
    width: '72%',               
    aspectRatio: 4 / 3,         
    backgroundColor: '#DFCFAF',
    padding: 5,                 
    borderWidth: 2,
    borderColor: '#5C4033',
    borderRadius: 4,
    marginBottom: 14,
  },
  imagem: {
    width: '100%',
    height: '100%',
    borderWidth: 1,
    borderColor: '#8C6B4A',
    resizeMode: 'cover',
  },
  tabelaInfo: {
    width: '100%',
    borderTopWidth: 1.5,
    borderTopColor: '#6E5239',
  },
  linha: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#C9B592',
  },
  ultimaLinha: {
    borderBottomWidth: 0,
    paddingBottom: 2,
  },
  label: {
    fontFamily: FONTE_VINTAGE,
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: '#7A5C43',
    marginBottom: 2,
  },
  valorDestaque: {
    fontFamily: FONTE_VINTAGE,
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2B1B12',
  },
  valor: {
    fontFamily: FONTE_VINTAGE,
    fontSize: 14,
    color: '#3B281E',
  },
  valorDescricao: {
    fontFamily: FONTE_VINTAGE,
    fontSize: 13.5,
    color: '#3B281E',
    lineHeight: 20,
    textAlign: 'justify',
  },
});