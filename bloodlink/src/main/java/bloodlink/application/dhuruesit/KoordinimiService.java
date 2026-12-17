package bloodlink.application.dhuresit;

import bloodlink.data.dhuruesit.DhuruesiRepository;
import bloodlink.data.dhuruesit.KoordinimiRepository;
import bloodlink.data.dhuruesit.TerminiRepository;
import bloodlink.domain.dhuruesit.KoordinimiDhuruesve;
import bloodlink.domain.dhuruesit.TerminiDhurimit;

import org.springframework.stereotype.Service;

@Service
public class KoordinimiService implements IKoordinimiDhuruesve {
    private final DhuruesiRepository dhuruesit;
    private final KoordinimiRepository koordinimet;
    private final TerminiRepository terminet;

    public KoordinimiService(DhuruesiRepository dhuruesit,
                             KoordinimiRepository koordinimet,
                             TerminiRepository terminet) {
        this.dhuruesit = dhuruesit;
        this.koordinimet = koordinimet;
        this.terminet = terminet;
    }

    @Override
    public KoordinimiDhuruesve koordinoDhuruesin(Long dhuruesiId, Long kerkesaId) {
        dhuruesit.findById(dhuruesiId)
                .orElseThrow(() -> new IllegalArgumentException("Dhuruesi nuk u gjet."));
        KoordinimiDhuruesve koordinimi = new KoordinimiDhuruesve();
        koordinimi.setDhuruesiId(dhuruesiId);
        koordinimi.setKerkesaId(kerkesaId);
        koordinimi.setStatusi("NE_PROCES");
        return koordinimet.save(koordinimi);
    }

    @Override
    public KoordinimiDhuruesve perditesoPergjigjen(Long koordinimiId, boolean konfirmuar) {
        KoordinimiDhuruesve koordinimi = koordinimet.findById(koordinimiId)
                .orElseThrow(() -> new IllegalArgumentException("Koordinimi nuk u gjet."));
        koordinimi.setPergjigjja(konfirmuar ? "PO" : "JO");
        koordinimi.setStatusi(konfirmuar ? "KONFIRMUAR" : "REFUZUAR");
        return koordinimet.save(koordinimi);
    }

    @Override
    public TerminiDhurimit caktoTerminin(TerminiDhurimit termini) {
        KoordinimiDhuruesve koordinimi = koordinimet.findById(termini.getKoordinimiId())
                .orElseThrow(() -> new IllegalArgumentException("Koordinimi nuk u gjet."));
        if (!"KONFIRMUAR".equals(koordinimi.getStatusi()))
            throw new IllegalArgumentException("Dhuruesi duhet ta konfirmojë koordinimin para caktimit të terminit.");
        termini.setStatusi("I_CAKTUAR");
        return terminet.save(termini);
    }

    @Override
    public TerminiDhurimit ndryshoStatusinETerminit(Long terminiId, String statusi) {
        if (!"I_KONFIRMUAR".equals(statusi) && !"I_ANULUAR".equals(statusi))
            throw new IllegalArgumentException("Përdor statusin I_KONFIRMUAR ose I_ANULUAR.");
        TerminiDhurimit termini = terminet.findById(terminiId)
                .orElseThrow(() -> new IllegalArgumentException("Termini nuk u gjet."));
        termini.setStatusi(statusi);
        return terminet.save(termini);
    }
}
