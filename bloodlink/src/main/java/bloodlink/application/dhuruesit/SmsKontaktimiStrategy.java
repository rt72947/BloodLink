package bloodlink.application.dhuruesit;

import bloodlink.domain.dhuruesit.Dhuruesi;
import org.springframework.stereotype.Component;

@Component("smsKontaktimiStrategy")
public class SmsKontaktimiStrategy implements IKontaktimiStrategy {

    @Override
    public void dergoMesazhin(Dhuruesi dhuruesi, String mesazhi) {
        if (dhuruesi.getTelefoni() == null
                || dhuruesi.getTelefoni().isBlank()) {
            throw new IllegalArgumentException(
                    "Dhuruesi nuk ka numër telefoni."
            );
        }

        throw new UnsupportedOperationException(
                "Dërgimi i SMS-it nuk është konfiguruar ende."
        );
    }
}