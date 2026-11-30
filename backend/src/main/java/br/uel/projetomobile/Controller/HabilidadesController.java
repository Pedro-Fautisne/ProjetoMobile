package br.uel.projetomobile.Controller;

import br.uel.projetomobile.Model.Habilidade;
import br.uel.projetomobile.Service.HabilidadeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/habilidades")
public class HabilidadesController {

    private final HabilidadeService service;

    @Autowired
    public HabilidadesController(HabilidadeService service){
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<Habilidade>> listar(){
        return ResponseEntity.ok(service.listarHabilidades());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Habilidade> buscar(@PathVariable Long id){
        try{
            return ResponseEntity.ok(service.buscarHabilidade(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/buscar")
    public ResponseEntity<?> buscar(@RequestParam(defaultValue = "") String termo) {
        try{
            return ResponseEntity.ok(service.buscaNavbar(termo));

        } catch (RuntimeException e) {
            return ResponseEntity.internalServerError()
                    .body("Erro ao buscar habilidade: " + e.getMessage());
        }
    }

    @PostMapping
    public ResponseEntity<Habilidade> adicionar(@Valid @RequestBody Habilidade h){
        service.adicionarHabilidade(h);
        return ResponseEntity.status(HttpStatus.CREATED).body(h);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Habilidade> remover(@PathVariable Long id){
        try{
            service.removerHabilidade(id);
            return ResponseEntity.status(HttpStatus.NO_CONTENT).body(null);
        }

        catch(RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Habilidade> atualizar(@PathVariable Long id, @Valid @RequestBody Habilidade h){

        try{
            service.atualizarHabilidade(id, h);
            return ResponseEntity.ok(h);
        }

        catch(RuntimeException e){
            return ResponseEntity.notFound().build();
        }
    }

}
