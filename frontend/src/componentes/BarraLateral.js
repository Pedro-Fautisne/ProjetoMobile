import { useRef, useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const LARGURA_BARRA = 52;

export default function BarraLateralVintage({
  telaAtiva,
  buscaAberta,
  onIrParaLista,
  onToggleBusca,
  onAbrirCadastro,
  onRecarregar,
}) {
  const [aberta, setAberta] = useState(false);
  const deslocamentoX = useRef(new Animated.Value(LARGURA_BARRA)).current;

  function alternarBarra() {
    const proximoEstado = !aberta;
    setAberta(proximoEstado);
    Animated.timing(deslocamentoX, {
      toValue: proximoEstado ? 0 : LARGURA_BARRA,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }

  return (
    <Animated.View
      style={[
        styles.wrapper,
        { transform: [{ translateX: deslocamentoX }] },
      ]}
    >
      {/* Aba de toque na lateral da tela */}
      <TouchableOpacity
        style={styles.abaLateral}
        onPress={alternarBarra}
        activeOpacity={0.85}
      >
        <Ionicons
          name={aberta ? 'chevron-forward' : 'chevron-back'}
          size={16}
          color="#EFE3C8"
        />
      </TouchableOpacity>

      {/* Painel vertical de ícones */}
      <View style={styles.painel}>
        <TouchableOpacity
          style={[
            styles.iconeBotao,
            telaAtiva === 'lista' && !buscaAberta && styles.iconeAtivo,
          ]}
          onPress={onIrParaLista}
        >
          <Ionicons name="book-outline" size={21} color="#2B1B12" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.iconeBotao, buscaAberta && styles.iconeAtivo]}
          onPress={onToggleBusca}
        >
          <Ionicons name="search-outline" size={21} color="#2B1B12" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.iconeBotao,
            telaAtiva === 'formulario' && styles.iconeAtivo,
          ]}
          onPress={onAbrirCadastro}
        >
          <Ionicons name="add-circle-outline" size={22} color="#2B1B12" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconeBotao} onPress={onRecarregar}>
          <Ionicons name="refresh-outline" size={20} color="#2B1B12" />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    right: 0,
    top: '34%',
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  abaLateral: {
    width: 24,
    height: 54,
    backgroundColor: '#4A3525',
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    borderWidth: 1.5,
    borderRightWidth: 0,
    borderColor: '#9C8262',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },
  painel: {
    width: LARGURA_BARRA,
    backgroundColor: '#EFE3C8',
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    borderWidth: 2,
    borderRightWidth: 0,
    borderColor: '#4A3525',
    paddingVertical: 10,
    alignItems: 'center',
    gap: 12,
    elevation: 6,
  },
  iconeBotao: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconeAtivo: {
    backgroundColor: '#DFCFAF',
    borderWidth: 1,
    borderColor: '#8C6B4A',
  },
});