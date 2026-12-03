import {
  View,
  Text,
  Image,
  StyleSheet,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const FONTE_VINTAGE = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  default: 'Georgia',
});

export default function CardVintage({
  kanji,
  nome,
  tipo,
  requisitos,
  descricao,
  imagem,
  onEditar,
  onExcluir,
}) {
  return (
    <View style={styles.cardExterno}>
      <View style={styles.cardInterno}>
        <Text style={styles.kanji}>{kanji}</Text>

        <View style={styles.molduraImagem}>
          <Image source={imagem} style={styles.imagem} />
        </View>

        <View style={styles.tabelaInfo}>
          <View style={styles.linha}>
            <Text style={styles.label}>Habilidade</Text>
            <Text style={styles.valorDestaque}>{nome}</Text>
          </View>

          <View style={styles.linha}>
            <Text style={styles.label}>Tipo</Text>
            <Text style={styles.valor}>{tipo}</Text>
          </View>

          <View style={styles.linha}>
            <Text style={styles.label}>Requisitos</Text>
            <Text style={styles.valor}>{requisitos || 'Nenhum'}</Text>
          </View>

          <View style={[styles.linha, styles.ultimaLinha]}>
            <Text style={styles.label}>Descrição</Text>
            <Text style={styles.valorDescricao}>{descricao}</Text>
          </View>
        </View>

        <View style={styles.acoesCard}>
          <TouchableOpacity style={styles.botaoAcao} onPress={onEditar}>
            <Ionicons name="create-outline" size={16} color="#4A3525" />
            <Text style={styles.textoAcao}>Editar</Text>
          </TouchableOpacity>

          <View style={styles.divisorAcao} />

          <TouchableOpacity style={styles.botaoAcao} onPress={onExcluir}>
            <Ionicons name="trash-outline" size={16} color="#7A2E22" />
            <Text style={[styles.textoAcao, styles.textoExcluir]}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardExterno: {
    width: '90%',
    backgroundColor: '#EFE3C8',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#4A3525',
    padding: 6,
    marginVertical: 12,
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
  acoesCard: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 12,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#C9B592',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  botaoAcao: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 14,
    gap: 5,
  },
  divisorAcao: {
    width: 1,
    height: 16,
    backgroundColor: '#C9B592',
  },
  textoAcao: {
    fontFamily: FONTE_VINTAGE,
    fontSize: 13,
    fontWeight: 'bold',
    color: '#4A3525',
  },
  textoExcluir: {
    color: '#7A2E22',
  },
});