package bloodlink.business.inventari;

import java.util.List;

public interface IInventariService {

    void regjistroDhurimin(DhurimiGjakut dhurimi);

    List<NjesiaGjakut> merrNjesiteEDisponueshme(
            String grupiGjakut, double sasia);

    boolean rezervoNjesiteEGjakut(RezervimiGjakut rezervimi);
}