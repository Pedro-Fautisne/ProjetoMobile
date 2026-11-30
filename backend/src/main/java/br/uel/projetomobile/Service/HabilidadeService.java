package br.uel.projetomobile.Service;

import br.uel.projetomobile.Model.Habilidade;
import br.uel.projetomobile.Repository.HabilidadesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class HabilidadeService {
    @Autowired
    private HabilidadesRepository repository;

    public List<Habilidade> listarHabilidades(){
        return repository.findAll();
    }

    public Habilidade buscarHabilidade(Long id){
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Habilidade com id " + id + " não encontrado"));
    }

    public List<Habilidade> buscaNavbar(String artefato){
        if (artefato == null || artefato.isBlank()) {
                return repository.findAll();
        }

        String artefatoLimpo = artefato.trim();
        return repository.findByNomeContainingIgnoreCaseOrTipoContainingIgnoreCase(artefatoLimpo, artefatoLimpo);
    }

    public void adicionarHabilidade(Habilidade h){
        repository.save(h);
    }

    public void removerHabilidade(Long id){
        if(!repository.existsById(id)){
            throw new RuntimeException("Habilidade com id " + id + " não encontrado");
        }

        else{
            repository.deleteById(id);
        }
    }

    public void atualizarHabilidade(Long id, Habilidade habilidade_atualizada) {
        repository.findById(id)
                .map(h -> {
                    h.setNome(habilidade_atualizada.getNome());
                    h.setTipo(habilidade_atualizada.getTipo());
                    h.setRequisitos(habilidade_atualizada.getRequisitos());
                    h.setDescricao(habilidade_atualizada.getDescricao());
                    h.setKanji(habilidade_atualizada.getKanji());
                    h.setImagemUrl(habilidade_atualizada.getImagemUrl());
                    return repository.save(h);
                })
                .orElseThrow(() -> new RuntimeException("Habilidade com id " + id + " não encontrado"));
    }

    public boolean habilidadeJaExiste(Habilidade h){
        return repository.existsByNomeAndIdNot(h.getNome(), h.getId());
    }

}
