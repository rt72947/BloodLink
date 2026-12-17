package bloodlink.domain.inventari;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NjesiaGjakutRepository
        extends JpaRepository<NjesiaGjakut, Integer> {

    List<NjesiaGjakut> findByGrupiGjakutIgnoreCase(String grupiGjakut);
}
