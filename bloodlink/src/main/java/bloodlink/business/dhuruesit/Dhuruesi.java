package bloodlink.business.dhuruesit;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "dhuruesit")
public class Dhuruesi {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String emri;
    private String mbiemri;
    @Column(unique = true)
    private String email;
    private String telefoni;
    private String grupiGjakut;
    private boolean disponueshem;
    private String statusi = "AKTIV";
    private LocalDate dataDhurimitFundit;

    public Dhuruesi() {}
    public Long getId() { return id; }
    public String getEmri() { return emri; }
    public void setEmri(String emri) { this.emri = emri; }
    public String getMbiemri() { return mbiemri; }
    public void setMbiemri(String mbiemri) { this.mbiemri = mbiemri; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getTelefoni() { return telefoni; }
    public void setTelefoni(String telefoni) { this.telefoni = telefoni; }
    public String getGrupiGjakut() { return grupiGjakut; }
    public void setGrupiGjakut(String grupiGjakut) { this.grupiGjakut = grupiGjakut; }
    public boolean isDisponueshem() { return disponueshem; }
    public void setDisponueshem(boolean disponueshem) { this.disponueshem = disponueshem; }
    public String getStatusi() { return statusi; }
    public void setStatusi(String statusi) { this.statusi = statusi; }
    public LocalDate getDataDhurimitFundit() { return dataDhurimitFundit; }
    public void setDataDhurimitFundit(LocalDate dataDhurimitFundit) { this.dataDhurimitFundit = dataDhurimitFundit; }
}