package bloodlink.business.dhuruesit;

import java.util.List;

public interface IDhuruesiService {
    Dhuruesi regjistroDhuruesin(Dhuruesi dhuruesi);
    List<Dhuruesi> gjejTeGjithe();
    List<Dhuruesi> kerkoDhuruesin(String grupiGjakut);
}