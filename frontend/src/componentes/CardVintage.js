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

        {/* Barra discreta de ações do card */}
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
  container: {
    flex: 1,
    backgroundColor: '#2B211A',
  },
  imagemFundo: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  lista: {
    flex: 1,
    backgroundColor: 'transparent',
    zIndex: 1,
  },
  conteudo: {
    paddingVertical: 40,
  },
  separador: {
    height: 24,
  },
  itemWrapper: {
    width: '100%',
    alignItems: 'center',
  },
  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    zIndex: 1,
  },
  textoStatus: {
    color: '#EFE3C8',
    marginTop: 12,
    fontSize: 16,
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