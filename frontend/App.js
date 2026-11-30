import { useEffect, useState } from 'react';
import { FlatList, View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import api from './src/service/api';
import CardVintage from './src/componentes/CardVintage';

export default function App() {
  const [habilidades, setHabilidades] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

useEffect(() => {
    async function carregarHabilidades() {
      try {
        const resposta = await api.get('/habilidades');
        setHabilidades(resposta.data);
      }
      
      catch (err) {
        setErro('Não foi possível conectar ao servidor.');
      }
      
      finally {
        setCarregando(false);
      }
    }
    carregarHabilidades();
  }, []);

if (carregando) {
    return (
      <View style={styles.centralizado}>
        <ActivityIndicator size="large" color="#EFE3C8" />
        <Text style={styles.textoStatus}>Carregando talentos...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centralizado}>
        <Text style={styles.textoStatus}>{erro}</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.lista}
      contentContainerStyle={styles.conteudo}
      data={habilidades}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => {
        const urlBanco = item.imagemUrl || item.imagem_url || item.imagemurl;
        return (
          <View style={styles.itemWrapper}>
            <CardVintage
            kanji={item.kanji || '技'}
            nome={item.nome}
            tipo={item.tipo}
            requisitos={item.requisitos}
            descricao={item.descricao}
            imagem={
              urlBanco
                ? { uri: urlBanco.trim(), headers: { 'User-Agent': 'Mozilla/5.0' } }
                : require('./assets/shiba.jpg')
            }
          />
        </View>
      );
      }}
    />
  );
}

const styles = StyleSheet.create({
  lista: {
    flex: 1,
    backgroundColor: '#2B211A',
  },
  conteudo: {
    paddingVertical: 40,
  },
  itemWrapper: {
    width: '100%',
    alignItems: 'center',
  },
  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2B211A',
    padding: 20,
  },
  textoStatus: {
    color: '#EFE3C8',
    marginTop: 12,
    fontSize: 16,
  },
});