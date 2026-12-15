package bloodlink.business.dhuruesit;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "terminet_dhurimit")
public class TerminiDhurimit {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long koordinimiId;
    private LocalDateTime dataOra;
    private String lokacioni;
    private String statusi = "I_CAKTUAR";

    public TerminiDhurimit() {}

    public Long getId() { return id; }
    public Long getKoordinimiId() { return koordinimiId; }
    public void setKoordinimiId(Long id) { this.koordinimiId = id; }
    public LocalDateTime getDataOra() { return dataOra; }
    public void setDataOra(LocalDateTime dataOra) { this.dataOra = dataOra; }
    public String getLokacioni() { return lokacioni; }
    public void setLokacioni(String lokacioni) { this.lokacioni = lokacioni; }
    public String getStatusi() { return statusi; }
    public void setStatusi(String statusi) { this.statusi = statusi; }
}