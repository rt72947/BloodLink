package bloodlink.data.inventari;

import org.springframework.data.jpa.repository.JpaRepository;

import bloodlink.domain.inventari.DhurimiGjakut;

public interface DhurimiRepository
        extends JpaRepository<DhurimiGjakut, Integer> {
}
