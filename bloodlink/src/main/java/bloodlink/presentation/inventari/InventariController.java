
package bloodlink.presentation.inventari;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import bloodlink.business.inventari.DhurimiGjakut;
import bloodlink.business.inventari.IInventariService;
import bloodlink.business.inventari.NjesiaGjakut;
import bloodlink.business.inventari.RezervimiGjakut;

@RestController
@RequestMapping("/api/inventari")
public class InventariController {

    private final IInventariService inventariService;

    public InventariController(
            IInventariService inventariService) {

        this.inventariService = inventariService;
    }

    @PostMapping("/dhurimet")
    public void regjistroDhurimin(
            @RequestBody DhurimiGjakut dhurimi) {

        inventariService.regjistroDhurimin(dhurimi);
    }

    @GetMapping("/njesite")
    public List<NjesiaGjakut> merrNjesiteEDisponueshme(
            @RequestParam String grupiGjakut,
            @RequestParam double sasia) {

        return inventariService.merrNjesiteEDisponueshme(
                grupiGjakut, sasia);
    }

    @PostMapping("/rezervimet")
    public boolean rezervoNjesiteEGjakut(
            @RequestBody RezervimiGjakut rezervimi) {

        return inventariService.rezervoNjesiteEGjakut(rezervimi);
    }
}
