package br.uel.projetomobile.Repository;


import br.uel.projetomobile.Model.Habilidade;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface HabilidadesRepository extends JpaRepository<Habilidade, Long> {

    public boolean existsByNomeAndIdNot(String nome, Long id);

    public List<Habilidade> findByNomeContainingIgnoreCaseOrTipoContainingIgnoreCase(String nome, String tipo);
}
