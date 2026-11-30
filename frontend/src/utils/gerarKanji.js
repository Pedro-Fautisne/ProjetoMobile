import axios from 'axios';

// Kanji reserva caso a tradução falhe ou não tenha o kanji (baseado no tipo)
const KANJI_POR_TIPO = {
  Intelectual: '智',
  'Arma de fogo/Físico': '銃',
  Físico: '力',
  Mágico: '魔',
};

export async function gerarKanjiAutomatico(nomeHabilidade, tipo = '') {
  const fallback = KANJI_POR_TIPO[tipo] || '技'; // '技' = técnica/habilidade

  if (!nomeHabilidade || !nomeHabilidade.trim()) {
    return fallback;
  }

  const primeiraPalavra = nomeHabilidade.trim().split(/\s+/)[0];

  try {
    const resposta = await axios.get('https://api.mymemory.translated.net/get', {
      params: {
        q: primeiraPalavra,
        langpair: 'pt|ja',
      },
    });

    const traduzido = resposta.data?.responseData?.translatedText || '';
    const apenasKanjis = traduzido.match(/[\u4e00-\u9faf]+/g);

    if (apenasKanjis && apenasKanjis.length > 0) {
      return apenasKanjis.join('').slice(0, 4);
    }

    return fallback;
  } catch (erro) {
    console.log('Erro ao traduzir kanji, usando padrão:', erro);
    return fallback;
  }
}