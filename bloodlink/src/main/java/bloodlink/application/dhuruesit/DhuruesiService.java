package bloodlink.application.dhuruesit;

import bloodlink.data.dhuruesit.DhuruesiRepository;
import bloodlink.domain.dhuruesit.Dhuruesi;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DhuruesiService implements IDhuruesiService {
    private final DhuruesiRepository repository;

    public DhuruesiService(DhuruesiRepository repository) {
        this.repository = repository;
    }

    @Override
    public Dhuruesi regjistroDhuruesin(Dhuruesi dhuruesi) {
        if (dhuruesi.getEmri() == null || dhuruesi.getEmri().isBlank())
            throw new IllegalArgumentException("Emri është i detyrueshëm.");
        if (dhuruesi.getEmail() == null || dhuruesi.getEmail().isBlank())
            throw new IllegalArgumentException("Email-i është i detyrueshëm.");
        if (repository.findByEmailIgnoreCase(dhuruesi.getEmail()).isPresent())
            throw new IllegalArgumentException("Ekziston një dhurues me këtë email.");
        if (dhuruesi.getStatusi() == null) dhuruesi.setStatusi("AKTIV");
        return repository.save(dhuruesi);
    }

    @Override
    public List<Dhuruesi> gjejTeGjithe() {
        return repository.findAll();
    }

    @Override
    public List<Dhuruesi> kerkoDhuruesin(String grupiGjakut) {
        return repository.findByGrupiGjakutIgnoreCaseAndDisponueshemTrue(grupiGjakut);
    }
}