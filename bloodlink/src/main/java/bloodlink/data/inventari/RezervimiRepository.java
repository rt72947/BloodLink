package bloodlink.data.inventari;

import org.springframework.data.jpa.repository.JpaRepository;

import bloodlink.domain.inventari.RezervimiGjakut;

public interface RezervimiRepository
        extends JpaRepository<RezervimiGjakut, Integer> {
}
