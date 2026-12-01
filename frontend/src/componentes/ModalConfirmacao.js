import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const FONTE_VINTAGE = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  default: 'Georgia',
});

export default function ModalConfirmacao({
  visivel,
  nomeHabilidade,
  apagando,
  onConfirmar,
  onCancelar,
}) {
  return (
    <Modal
      visible={visivel}
      transparent
      animationType="fade"
      onRequestClose={onCancelar}
    >
      <View style={styles.fundoEscuro}>
        <View style={styles.cardExterno}>
          <View style={styles.cardInterno}>
            <View style={styles.iconeWrapper}>
              <Ionicons name="warning-outline" size={28} color="#7A2E22" />
            </View>

            <Text style={styles.titulo}>Apagar Talento</Text>

            <Text style={styles.mensagem}>
              Tem certeza que deseja remover permanentemente{' '}
              <Text style={styles.destaque}>"{nomeHabilidade}"</Text> do grimório?
            </Text>

            <Text style={styles.subAviso}>
              Esta ação não poderá ser desfeita.
            </Text>

            <View style={styles.botoesLinha}>
              <TouchableOpacity
                style={styles.botaoCancelar}
                onPress={onCancelar}
                disabled={apagando}
              >
                <Text style={styles.textoCancelar}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.botaoExcluir}
                onPress={onConfirmar}
                disabled={apagando}
              >
                <Text style={styles.textoExcluir}>
                  {apagando ? 'Apagando...' : 'Apagar'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fundoEscuro: {
    flex: 1,
    backgroundColor: 'rgba(20, 13, 9, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  cardExterno: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#EFE3C8',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#4A3525',
    padding: 6,
    elevation: 8,
  },
  cardInterno: {
    borderWidth: 1,
    borderColor: '#9C8262',
    borderRadius: 6,
    padding: 18,
    alignItems: 'center',
  },
  iconeWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DFCFAF',
    borderWidth: 1,
    borderColor: '#9C8262',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  titulo: {
    fontFamily: FONTE_VINTAGE,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2B1B12',
    marginBottom: 8,
  },
  mensagem: {
    fontFamily: FONTE_VINTAGE,
    fontSize: 14,
    color: '#3B281E',
    textAlign: 'center',
    lineHeight: 20,
  },
  destaque: {
    fontWeight: 'bold',
    color: '#2B1B12',
  },
  subAviso: {
    fontFamily: FONTE_VINTAGE,
    fontSize: 12,
    fontStyle: 'italic',
    color: '#7A5C43',
    marginTop: 6,
    marginBottom: 18,
  },
  botoesLinha: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
  },
  botaoCancelar: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#6E5239',
    backgroundColor: '#DFCFAF',
    alignItems: 'center',
  },
  textoCancelar: {
    fontFamily: FONTE_VINTAGE,
    fontWeight: 'bold',
    color: '#3B281E',
  },
  botaoExcluir: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#4A1811',
    backgroundColor: '#7A2E22',
    alignItems: 'center',
  },
  textoExcluir: {
    fontFamily: FONTE_VINTAGE,
    fontWeight: 'bold',
    color: '#EFE3C8',
  },
});