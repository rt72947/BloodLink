
package bloodlink.application.inventari;

import java.util.Collections;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import bloodlink.data.inventari.InventariRepository;
import bloodlink.domain.inventari.DhurimiGjakut;
import bloodlink.domain.inventari.NjesiaGjakut;
import bloodlink.domain.inventari.NjesiaGjakutFactory;
import bloodlink.domain.inventari.RezervimiGjakut;

@Service
public class InventariService implements IInventariService {

    private final InventariRepository inventariRepository;
    private final NjesiaGjakutFactory njesiaGjakutFactory;

    public InventariService(
            InventariRepository inventariRepository,
            NjesiaGjakutFactory njesiaGjakutFactory) {

        this.inventariRepository = inventariRepository;
        this.njesiaGjakutFactory = njesiaGjakutFactory;
    }

    @Override
    @Transactional
    public void regjistroDhurimin(DhurimiGjakut dhurimi) {

        if (dhurimi == null || !dhurimi.validoDhurimin()) {
            throw new IllegalArgumentException(
                    "Dhurimi nuk eshte valid!");
        }

        dhurimi.regjistroDhurimin();

        inventariRepository.ruajDhurimin(dhurimi);

        List<NjesiaGjakut> njesite =
                njesiaGjakutFactory.krijoNjesite(dhurimi);

        for (NjesiaGjakut njesia : njesite) {
            inventariRepository.ruajNjesine(njesia);
        }
    }

    @Override
    public List<NjesiaGjakut> merrNjesiteEDisponueshme(
            String grupiGjakut, double sasia) {

        if (grupiGjakut == null || grupiGjakut.trim().isEmpty()
                || sasia <= 0) {
            throw new IllegalArgumentException(
                    "Te dhenat e kerkimit nuk jane valide!");
        }

        List<NjesiaGjakut> njesite =
                inventariRepository.gjejNjesiteEDisponueshme(
                        grupiGjakut);

        double sasiaTotale = 0;

        for (NjesiaGjakut njesia : njesite) {
            sasiaTotale += njesia.getSasia();
        }

        if (sasiaTotale < sasia) {
            return Collections.emptyList();
        }

        return njesite;
    }

    @Override
    @Transactional
    public boolean rezervoNjesiteEGjakut(
            RezervimiGjakut rezervimi) {

        if (rezervimi == null || !rezervimi.validoRezervimin()) {
            return false;
        }

        List<NjesiaGjakut> njesite =
                inventariRepository.gjejNjesiteEDisponueshme(
                        rezervimi.getGrupiGjakut());

        double sasiaTotale = 0;

        for (NjesiaGjakut njesia : njesite) {
            sasiaTotale += njesia.getSasia();
        }

        if (sasiaTotale < rezervimi.getSasiaRezervuar()) {
            return false;
        }

        double sasiaMbetur = rezervimi.getSasiaRezervuar();

        for (NjesiaGjakut njesia : njesite) {

            if (sasiaMbetur <= 0) {
                break;
            }

            double sasiaPerRezervim =
                    Math.min(njesia.getSasia(), sasiaMbetur);

            njesia.rezervoNjesine(sasiaPerRezervim);

            sasiaMbetur -= sasiaPerRezervim;
        }

        rezervimi.krijoRezervimin();
        rezervimi.konfirmoRezervimin();

        inventariRepository.ruajRezervimin(rezervimi);

        return true;
    }
}