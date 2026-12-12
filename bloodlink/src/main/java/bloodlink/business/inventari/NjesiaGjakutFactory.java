
package bloodlink.business.inventari;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Component;

@Component
public class NjesiaGjakutFactory {

    public List<NjesiaGjakut> krijoNjesite(
            DhurimiGjakut dhurimi) {

        List<NjesiaGjakut> njesite = new ArrayList<>();

        if (dhurimi == null || !dhurimi.validoDhurimin()) {
            return njesite;
        }

        LocalDate dataShtimit = dhurimi.getDataDhurimit();
        LocalDate dataSkadimit = dataShtimit.plusDays(42);

        NjesiaGjakut njesia = new NjesiaGjakut(
                "NJ-" + System.currentTimeMillis(),
                dhurimi.getGrupiGjakut(),
                dataShtimit,
                dataSkadimit,
                dhurimi.getSasia()
        );

        njesite.add(njesia);

        return njesite;
    }
}
