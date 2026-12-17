package bloodlink.application.inventari;

import java.util.List;

import bloodlink.domain.inventari.DhurimiGjakut;
import bloodlink.domain.inventari.NjesiaGjakut;
import bloodlink.domain.inventari.RezervimiGjakut;

public interface IInventariService {

    void regjistroDhurimin(DhurimiGjakut dhurimi);

    List<NjesiaGjakut> merrNjesiteEDisponueshme(
            String grupiGjakut, double sasia);

    boolean rezervoNjesiteEGjakut(RezervimiGjakut rezervimi);
}