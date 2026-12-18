package bloodlink.data.auth;

import bloodlink.domain.auth.Perdoruesi;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PerdoruesiRepository extends JpaRepository<Perdoruesi, Long> {

    Optional<Perdoruesi> findByEmail(String email);

    boolean existsByEmail(String email);
}