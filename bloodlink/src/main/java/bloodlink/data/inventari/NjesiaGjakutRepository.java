package bloodlink.data.inventari;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import bloodlink.business.inventari.NjesiaGjakut;

public interface NjesiaGjakutRepository
        extends JpaRepository<NjesiaGjakut, Integer> {

    List<NjesiaGjakut> findByGrupiGjakutIgnoreCase(String grupiGjakut);
}
