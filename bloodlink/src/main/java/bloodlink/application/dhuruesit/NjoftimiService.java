package bloodlink.application.dhuruesit;

import bloodlink.data.dhuruesit.DhuruesiRepository;
import bloodlink.data.dhuruesit.NjoftimiRepository;
import bloodlink.domain.dhuruesit.Njoftimi;

import org.springframework.stereotype.Service;

@Service
public class NjoftimiService {
    private final DhuruesiRepository dhuruesit;
    private final NjoftimiRepository njoftimet;

    public NjoftimiService(DhuruesiRepository dhuruesit, NjoftimiRepository njoftimet) {
        this.dhuruesit = dhuruesit;
        this.njoftimet = njoftimet;
    }

    public Njoftimi krijo(Njoftimi njoftimi) {
        dhuruesit.findById(njoftimi.getDhuruesiId())
                .orElseThrow(() -> new IllegalArgumentException("Dhuruesi nuk u gjet."));
        njoftimi.setStatusi("KRIJUAR");
        return njoftimet.save(njoftimi);
    }
}