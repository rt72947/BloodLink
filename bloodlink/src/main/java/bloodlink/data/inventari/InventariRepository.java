
package bloodlink.data.inventari;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Repository;

import bloodlink.domain.inventari.DhurimiGjakut;
import bloodlink.domain.inventari.DhurimiRepository;
import bloodlink.domain.inventari.NjesiaGjakut;
import bloodlink.domain.inventari.NjesiaGjakutRepository;
import bloodlink.domain.inventari.RezervimiGjakut;
import bloodlink.domain.inventari.RezervimiRepository;

@Repository
public class InventariRepository {

    private final DhurimiRepository dhurimiRepository;
    private final NjesiaGjakutRepository njesiaRepository;
    private final RezervimiRepository rezervimiRepository;

    public InventariRepository(
            DhurimiRepository dhurimiRepository,
            NjesiaGjakutRepository njesiaRepository,
            RezervimiRepository rezervimiRepository) {

        this.dhurimiRepository = dhurimiRepository;
        this.njesiaRepository = njesiaRepository;
        this.rezervimiRepository = rezervimiRepository;
    }

    public void ruajDhurimin(DhurimiGjakut dhurimi) {
        dhurimiRepository.save(dhurimi);
    }

    public void ruajNjesine(NjesiaGjakut njesia) {
        njesiaRepository.save(njesia);
    }

    public List<NjesiaGjakut> gjejNjesiteEDisponueshme(
            String grupiGjakut) {

        List<NjesiaGjakut> rezultati = new ArrayList<>();

        List<NjesiaGjakut> njesite =
                njesiaRepository.findByGrupiGjakutIgnoreCase(grupiGjakut);

        for (NjesiaGjakut njesia : njesite) {
            if (njesia.kontrolloDisponueshmerine()) {
                rezultati.add(njesia);
            }
        }

        return rezultati;
    }

    public void ruajRezervimin(RezervimiGjakut rezervimi) {
        rezervimiRepository.save(rezervimi);
    }
}
