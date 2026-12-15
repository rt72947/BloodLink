package bloodlink.business.dhuruesit;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "njoftimet")
public class Njoftimi {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long dhuruesiId;
    @Column(length = 1000)
    private String mesazhi;
    private String menyraKontaktimit;
    private String statusi = "KRIJUAR";
    private LocalDateTime krijuarMe = LocalDateTime.now();

    public Njoftimi() {}
    public Long getId() { return id; }
    public Long getDhuruesiId() { return dhuruesiId; }
    public void setDhuruesiId(Long v) { dhuruesiId = v; }
    public String getMesazhi() { return mesazhi; }
    public void setMesazhi(String v) { mesazhi = v; }
    public String getMenyraKontaktimit() { return menyraKontaktimit; }
    public void setMenyraKontaktimit(String v) { menyraKontaktimit = v; }
    public String getStatusi() { return statusi; }
    public void setStatusi(String v) { statusi = v; }
    public LocalDateTime getKrijuarMe() { return krijuarMe; }
    public void setKrijuarMe(LocalDateTime v) { krijuarMe = v; }
}

