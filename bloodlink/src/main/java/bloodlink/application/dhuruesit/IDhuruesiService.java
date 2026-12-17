package bloodlink.application.dhuresit;

import java.util.List;

import bloodlink.domain.dhuruesit.Dhuruesi;

public interface IDhuruesiService {
    Dhuruesi regjistroDhuruesin(Dhuruesi dhuruesi);
    List<Dhuruesi> gjejTeGjithe();
    List<Dhuruesi> kerkoDhuruesin(String grupiGjakut);
}