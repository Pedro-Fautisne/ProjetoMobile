import { useEffect, useState } from 'react';
import {
  FlatList,
  View,
  Text,
  TextInput,
  ActivityIndicator,
  StyleSheet,
  Image,
  Alert,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import api from './src/service/api';
import CardVintage from './src/componentes/CardVintage';
import FormularioHabilidade from './src/componentes/FormularioHabilidade';
import BarraLateralVintage from './src/componentes/BarraLateral';
import ModalConfirmacao from './src/componentes/ModalConfirmacao';

const FONTE_VINTAGE = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  default: 'Georgia',
});

export default function App() {
  const [habilidades, setHabilidades] = useState([]);
  const [carregandoInicial, setCarregandoInicial] = useState(true);
  const [buscando, setBuscando] = useState(false);
  const [erro, setErro] = useState(null);

  const [telaAtiva, setTelaAtiva] = useState('lista'); // 'lista' | 'formulario'
  const [habilidadeEditando, setHabilidadeEditando] = useState(null);

  // Estados do modal de confirmação de exclusão
  const [habilidadeParaExcluir, setHabilidadeParaExcluir] = useState(null);
  const [apagando, setApagando] = useState(false);

  // Estados da barra de busca com atraso
  const [buscaAberta, setBuscaAberta] = useState(false);
  const [termoBusca, setTermoBusca] = useState('');

  async function carregarHabilidades(termo = '') {
    setErro(null);
    try {
      const rota = termo ? '/habilidades/buscar' : '/habilidades';
      const config = termo ? { params: { termo } } : {};
      const resposta = await api.get(rota, config);
      setHabilidades(Array.isArray(resposta.data) ? resposta.data : []);
    } catch (err) {
      console.log('Erro na API:', err.message);
      setErro('Não foi possível conectar ao servidor.');
    } finally {
      setCarregandoInicial(false);
      setBuscando(false);
    }
  }

  // Controla o carregamento inicial e o atraso (debounce) na digitação
  useEffect(() => {
    const termoLimpo = termoBusca.trim();

    if (!termoLimpo) {
      carregarHabilidades('');
      return;
    }

    setBuscando(true);
    const temporizador = setTimeout(() => {
      carregarHabilidades(termoLimpo);
    }, 450);

    return () => clearTimeout(temporizador);
  }, [termoBusca]);

  async function handleSalvarHabilidade(dados) {
    try {
      if (habilidadeEditando) {
        await api.put(`/habilidades/${habilidadeEditando.id}`, dados);
      } else {
        await api.post('/habilidades', dados);
      }
      setHabilidadeEditando(null);
      setTelaAtiva('lista');
      carregarHabilidades(termoBusca.trim());
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível salvar a habilidade no servidor.');
    }
  }

  async function handleConfirmarExclusao() {
    if (!habilidadeParaExcluir) return;

    setApagando(true);
    try {
      await api.delete(`/habilidades/${habilidadeParaExcluir.id}`);
      setHabilidadeParaExcluir(null);
      carregarHabilidades(termoBusca.trim());
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível excluir esta habilidade.');
    } finally {
      setApagando(false);
    }
  }

  return (
    <View style={styles.container}>
      <Image
        source={require('./assets/background.jpg')}
        style={styles.imagemFundo}
        resizeMode="cover"
      />

      {/* Modal vintage de confirmação para apagar */}
      <ModalConfirmacao
        visivel={habilidadeParaExcluir !== null}
        nomeHabilidade={habilidadeParaExcluir?.nome || ''}
        apagando={apagando}
        onConfirmar={handleConfirmarExclusao}
        onCancelar={() => setHabilidadeParaExcluir(null)}
      />

      {/* Barra lateral vertical retrátil */}
      <BarraLateralVintage
        telaAtiva={telaAtiva}
        buscaAberta={buscaAberta}
        onIrParaLista={() => {
          setTelaAtiva('lista');
          setHabilidadeEditando(null);
        }}
        onToggleBusca={() => {
          setTelaAtiva('lista');
          setBuscaAberta((prev) => {
            if (prev) setTermoBusca(''); // Limpa a busca ao fechar a barra
            return !prev;
          });
        }}
        onAbrirCadastro={() => {
          setHabilidadeEditando(null);
          setTelaAtiva('formulario');
        }}
        onRecarregar={() => {
          setBuscando(true);
          carregarHabilidades(termoBusca.trim());
        }}
      />

      {/* Barra de busca vintage */}
      {telaAtiva === 'lista' && buscaAberta && (
        <View style={styles.barraBuscaWrapper}>
          <View style={styles.barraBusca}>
            <Ionicons name="search" size={18} color="#5C4033" />
            <TextInput
              style={styles.inputBusca}
              placeholder="Buscar por nome ou tipo..."
              placeholderTextColor="#8C6B4A"
              value={termoBusca}
              onChangeText={setTermoBusca}
            />
            {buscando ? (
              <ActivityIndicator size="small" color="#5C4033" />
            ) : (
              termoBusca.length > 0 && (
                <TouchableOpacity onPress={() => setTermoBusca('')}>
                  <Ionicons name="close-circle" size={18} color="#7A5C43" />
                </TouchableOpacity>
              )
            )}
          </View>
        </View>
      )}

      {/* Conteúdo principal */}
      {telaAtiva === 'formulario' ? (
        <View style={styles.camadaFrente}>
          <FormularioHabilidade
            habilidadeEditando={habilidadeEditando}
            onSalvar={handleSalvarHabilidade}
            onCancelar={() => {
              setHabilidadeEditando(null);
              setTelaAtiva('lista');
            }}
          />
        </View>
      ) : carregandoInicial ? (
        <View style={styles.centralizado}>
          <ActivityIndicator size="large" color="#EFE3C8" />
          <Text style={styles.textoStatus}>Carregando o sistema...</Text>
        </View>
      ) : erro ? (
        <View style={styles.centralizado}>
          <Text style={styles.textoStatus}>{erro}</Text>
        </View>
      ) : (
        <FlatList
          style={styles.lista}
          contentContainerStyle={[
            styles.conteudo,
            buscaAberta && { paddingTop: 12 },
          ]}
          data={habilidades}
          keyExtractor={(item) => String(item.id)}
          ItemSeparatorComponent={() => <View style={styles.separador} />}
          ListEmptyComponent={
            <View style={styles.centralizado}>
              <Text style={styles.textoStatus}>
                Nenhuma habilidade encontrada.
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.itemWrapper}>
              <CardVintage
                kanji={item.kanji || '技'}
                nome={item.nome}
                tipo={item.tipo}
                requisitos={item.requisitos}
                descricao={item.descricao}
                imagem={
                  item.imagemUrl
                    ? { uri: item.imagemUrl }
                    : require('./assets/shiba.jpg')
                }
                onEditar={() => {
                  setHabilidadeEditando(item);
                  setTelaAtiva('formulario');
                }}
                onExcluir={() => setHabilidadeParaExcluir(item)}
              />
            </View>
          )}
        />
      )}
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
  camadaFrente: {
    flex: 1,
    zIndex: 1,
  },
  barraBuscaWrapper: {
    paddingTop: 46,
    paddingHorizontal: 20,
    paddingBottom: 6,
    zIndex: 2,
  },
  barraBusca: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFE3C8',
    borderWidth: 2,
    borderColor: '#4A3525',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  inputBusca: {
    flex: 1,
    fontFamily: FONTE_VINTAGE,
    fontSize: 14,
    color: '#2B1B12',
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
    height: 16,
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
});