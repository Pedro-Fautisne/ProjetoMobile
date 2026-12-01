import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const FONTE_VINTAGE = Platform.select({
  ios: 'Georgia',
  android: 'serif',
});

export default function FormularioHabilidade({
  habilidadeEditando,
  onSalvar,
  onCancelar,
}) {
  const [nome, setNome] = useState('');
  const [tipo, setTipo] = useState('');
  const [requisitos, setRequisitos] = useState('');
  const [descricao, setDescricao] = useState('');
  const [imagemUrl, setImagemUrl] = useState('');
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (habilidadeEditando) {
      setNome(habilidadeEditando.nome || '');
      setTipo(habilidadeEditando.tipo || '');
      setRequisitos(habilidadeEditando.requisitos || '');
      setDescricao(habilidadeEditando.descricao || '');
      setImagemUrl(habilidadeEditando.imagemUrl || '');
    } else {
      setNome('');
      setTipo('');
      setRequisitos('');
      setDescricao('');
      setImagemUrl('');
    }
  }, [habilidadeEditando]);

  async function handleConfirmar() {
    if (!nome.trim() || !tipo.trim() || !descricao.trim()) {
      Alert.alert(
        'Campos obrigatórios',
        'Preencha pelo menos Nome, Tipo e Descrição da habilidade.'
      );
      return;
    }

    setSalvando(true);
    try {
      await onSalvar({
        nome: nome.trim(),
        tipo: tipo.trim(),
        requisitos: requisitos.trim() || null,
        descricao: descricao.trim(),
        imagemUrl: imagemUrl.trim() || null,
      });
    } finally {
      setSalvando(false);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.cardExterno}>
        <View style={styles.cardInterno}>
          <Text style={styles.titulo}>
            {habilidadeEditando ? 'Editar Talento' : 'Novo Talento'}
          </Text>

          {/* Aviso de Kanji automático */}
          <View style={styles.seloKanji}>
            <Ionicons name="sparkles-outline" size={14} color="#5C4033" />
            <Text style={styles.textoSeloKanji}>
              {habilidadeEditando?.kanji
                ? `Kanji vinculado: ${habilidadeEditando.kanji}`
                : 'Kanji gerado automaticamente pelo sistema'}
            </Text>
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Nome da Habilidade *</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Instinto Incandescente"
              placeholderTextColor="#9C8262"
              value={nome}
              onChangeText={setNome}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Tipo *</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Magia, Combate, Intelectual"
              placeholderTextColor="#9C8262"
              value={tipo}
              onChangeText={setTipo}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Requisitos</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Nível 2, Manejo de arma IV"
              placeholderTextColor="#9C8262"
              value={requisitos}
              onChangeText={setRequisitos}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>URL da Imagem</Text>
            <TextInput
              style={styles.input}
              placeholder="https://..."
              placeholderTextColor="#9C8262"
              autoCapitalize="none"
              value={imagemUrl}
              onChangeText={setImagemUrl}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Descrição *</Text>
            <TextInput
              style={[styles.input, styles.inputMultilinha]}
              placeholder="Descreva os efeitos e regras do talento..."
              placeholderTextColor="#9C8262"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              value={descricao}
              onChangeText={setDescricao}
            />
          </View>

          <View style={styles.botoesLinha}>
            <TouchableOpacity
              style={styles.botaoCancelar}
              onPress={onCancelar}
              disabled={salvando}
            >
              <Text style={styles.textoBotaoCancelar}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoSalvar}
              onPress={handleConfirmar}
              disabled={salvando}
            >
              <Text style={styles.textoBotaoSalvar}>
                {salvando ? 'Gravando...' : 'Salvar'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  cardExterno: {
    width: '90%',
    backgroundColor: '#EFE3C8',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#4A3525',
    padding: 6,
    elevation: 5,
  },
  cardInterno: {
    borderWidth: 1,
    borderColor: '#9C8262',
    borderRadius: 6,
    padding: 16,
  },
  titulo: {
    fontFamily: FONTE_VINTAGE,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2B1B12',
    textAlign: 'center',
    marginBottom: 8,
  },
  seloKanji: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DFCFAF',
    borderWidth: 1,
    borderColor: '#9C8262',
    borderRadius: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginBottom: 14,
    gap: 6,
  },
  textoSeloKanji: {
    fontFamily: FONTE_VINTAGE,
    fontSize: 12,
    fontStyle: 'italic',
    color: '#4A3525',
  },
  campo: {
    marginBottom: 12,
  },
  label: {
    fontFamily: FONTE_VINTAGE,
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: '#7A5C43',
    marginBottom: 4,
  },
  input: {
    fontFamily: FONTE_VINTAGE,
    fontSize: 14,
    color: '#2B1B12',
    backgroundColor: '#F7EFE0',
    borderWidth: 1,
    borderColor: '#8C6B4A',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  inputMultilinha: {
    minHeight: 88,
  },
  botoesLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    gap: 10,
  },
  botaoCancelar: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#6E5239',
    alignItems: 'center',
    backgroundColor: '#DFCFAF',
  },
  textoBotaoCancelar: {
    fontFamily: FONTE_VINTAGE,
    fontWeight: 'bold',
    color: '#3B281E',
  },
  botaoSalvar: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#2B1B12',
    alignItems: 'center',
    backgroundColor: '#4A3525',
  },
  textoBotaoSalvar: {
    fontFamily: FONTE_VINTAGE,
    fontWeight: 'bold',
    color: '#EFE3C8',
  },
});