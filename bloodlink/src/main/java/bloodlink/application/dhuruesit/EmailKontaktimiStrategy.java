package bloodlink.application.dhuruesit;

import bloodlink.domain.dhuruesit.Dhuruesi;
import org.springframework.stereotype.Component;

@Component("emailKontaktimiStrategy")
public class EmailKontaktimiStrategy implements IKontaktimiStrategy {

    @Override
    public void dergoMesazhin(Dhuruesi dhuruesi, String mesazhi) {
        if (dhuruesi.getEmail() == null || dhuruesi.getEmail().isBlank()) {
            throw new IllegalArgumentException(
                    "Dhuruesi nuk ka adresë email-i."
            );
        }

        throw new UnsupportedOperationException(
                "Dërgimi i email-it nuk është konfiguruar ende."
        );
    }
}

