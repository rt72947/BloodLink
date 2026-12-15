package bloodlink.data.dhuruesit;

import bloodlink.business.dhuruesit.Dhuruesi;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface DhuruesiRepository extends JpaRepository<Dhuruesi, Long> {
    List<Dhuruesi> findByGrupiGjakutIgnoreCaseAndDisponueshemTrue(String grupiGjakut);
    Optional<Dhuruesi> findByEmailIgnoreCase(String email);
}