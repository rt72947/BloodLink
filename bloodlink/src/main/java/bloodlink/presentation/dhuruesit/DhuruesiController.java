package bloodlink.presentation.dhuruesit;

import bloodlink.application.dhuruesit.IDhuruesiService;
import bloodlink.domain.dhuruesit.Dhuruesi;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/dhuruesit")
public class DhuruesiController {
    private final IDhuruesiService service;

    public DhuruesiController(IDhuruesiService service) {
        this.service = service;
    }

    @PostMapping
    public Dhuruesi regjistro(@RequestBody Dhuruesi dhuruesi) {
        return service.regjistroDhuruesin(dhuruesi);
    }

    @GetMapping
    public List<Dhuruesi> shfaqTeGjithe() {
        return service.gjejTeGjithe();
    }

    @GetMapping("/kerko")
    public List<Dhuruesi> kerko(@RequestParam String grupiGjakut) {
        return service.kerkoDhuruesin(grupiGjakut);
    }
}