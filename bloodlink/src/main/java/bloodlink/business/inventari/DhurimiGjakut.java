
package bloodlink.business.inventari;

import java.time.LocalDate;
import jakarta.persistence.*;

@Entity
@Table(name = "dhurimet")
public class DhurimiGjakut {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int dhurimiID;

    private LocalDate dataDhurimit;
    private double sasia;
    private String grupiGjakut;
    private String rezultatiKontrollit;
    private String statusi;

    public DhurimiGjakut() {
    }

    public DhurimiGjakut(LocalDate dataDhurimit,
            double sasia, String grupiGjakut,
            String rezultatiKontrollit) {

        this.dataDhurimit = dataDhurimit;
        this.sasia = sasia;
        this.grupiGjakut = grupiGjakut;
        this.rezultatiKontrollit = rezultatiKontrollit;
        this.statusi = "Ne pritje";
    }

    public boolean validoDhurimin() {
        return dataDhurimit != null
                && !dataDhurimit.isAfter(LocalDate.now())
                && sasia > 0
                && grupiGjakut != null
                && !grupiGjakut.trim().isEmpty()
                && "Negativ".equalsIgnoreCase(rezultatiKontrollit);
    }

    public void regjistroDhurimin() {
        if (validoDhurimin()) {
            statusi = "Regjistruar";
        }
    }

    public int getDhurimiID() {
        return dhurimiID;
    }

    public LocalDate getDataDhurimit() {
        return dataDhurimit;
    }

    public double getSasia() {
        return sasia;
    }

    public String getGrupiGjakut() {
        return grupiGjakut;
    }

    public String getRezultatiKontrollit() {
        return rezultatiKontrollit;
    }

    public String getStatusi() {
        return statusi;
    }
}
