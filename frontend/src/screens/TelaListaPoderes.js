import { useEffect, useState } from 'react';
import {
  FlatList,
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  Image,
} from 'react-native';
import api from '../service/api';
import CardVintage from '../componentes/CardVintage';

function TelaListaPoderes() {
  const [habilidades, setHabilidades] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function carregarHabilidades() {
      try {
        const resposta = await api.get('/habilidades');
        console.log('Dados recebidos da API:', resposta.data);
        setHabilidades(Array.isArray(resposta.data) ? resposta.data : []);
      } catch (err) {
        setErro('Não foi possível conectar ao servidor.');
      } finally {
        setCarregando(false);
      }
    }
    carregarHabilidades();
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/background.jpg')}
        style={styles.imagemFundo}
        resizeMode="cover"
      />

      {carregando ? (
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
          contentContainerStyle={styles.conteudo}
          data={habilidades}
          keyExtractor={(item) => String(item.id)}
          ItemSeparatorComponent={() => <View style={styles.separador} />}
          ListEmptyComponent={
            <View style={styles.centralizado}>
              <Text style={styles.textoStatus}>
              Nenhuma habilidade encontrada no banco de dados.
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
                    : require('../../assets/shiba.jpg')
                }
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
  lista: {
    flex: 1,
    backgroundColor: 'transparent',
    zIndex: 1,
  },
  conteudo: {
    paddingVertical: 40,
  },
  separador: {
    height: 75,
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

export default TelaListaPoderes;