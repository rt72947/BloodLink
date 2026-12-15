package bloodlink.business.dhuruesit;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "koordinimet_dhuruesve")
public class KoordinimiDhuruesve {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long dhuruesiId;
    private Long kerkesaId;
    private String pergjigjja;
    private String statusi = "NE_PROCES";
    private LocalDateTime krijuarMe = LocalDateTime.now();

    public KoordinimiDhuruesve() {}
    public Long getId() { return id; }
    public Long getDhuruesiId() { return dhuruesiId; }
    public void setDhuruesiId(Long v) { dhuruesiId = v; }
    public Long getKerkesaId() { return kerkesaId; }
    public void setKerkesaId(Long v) { kerkesaId = v; }
    public String getPergjigjja() { return pergjigjja; }
    public void setPergjigjja(String v) { pergjigjja = v; }
    public String getStatusi() { return statusi; }
    public void setStatusi(String v) { statusi = v; }
    public LocalDateTime getKrijuarMe() { return krijuarMe; }
    public void setKrijuarMe(LocalDateTime v) { krijuarMe = v; }
}