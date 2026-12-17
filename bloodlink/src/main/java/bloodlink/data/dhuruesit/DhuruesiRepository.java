package bloodlink.data.dhuruesit;

import org.springframework.data.jpa.repository.JpaRepository;

import bloodlink.domain.dhuruesit.Dhuruesi;

import java.util.List;
import java.util.Optional;

public interface DhuruesiRepository extends JpaRepository<Dhuruesi, Long> {
    List<Dhuruesi> findByGrupiGjakutIgnoreCaseAndDisponueshemTrue(String grupiGjakut);
    Optional<Dhuruesi> findByEmailIgnoreCase(String email);
}