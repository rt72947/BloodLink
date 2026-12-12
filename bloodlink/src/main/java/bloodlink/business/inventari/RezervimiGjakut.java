
package bloodlink.business.inventari;

import java.time.LocalDate;
import jakarta.persistence.*;

@Entity
@Table(name = "rezervimet")
public class RezervimiGjakut {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int rezervimiID;

    private LocalDate dataRezervimit;
    private double sasiaRezervuar;
    private String grupiGjakut;
    private String statusi;

    // Konstruktor pa parametra per JPA
    public RezervimiGjakut() {
    }

    public RezervimiGjakut(LocalDate dataRezervimit,
            double sasiaRezervuar,
            String grupiGjakut) {

        this.dataRezervimit = dataRezervimit;
        this.sasiaRezervuar = sasiaRezervuar;
        this.grupiGjakut = grupiGjakut;
        this.statusi = "Ne pritje";
    }

    public boolean validoRezervimin() {
        return sasiaRezervuar > 0
                && dataRezervimit != null
                && !dataRezervimit.isBefore(LocalDate.now())
                && grupiGjakut != null
                && !grupiGjakut.trim().isEmpty();
    }

    public void krijoRezervimin() {
        if (validoRezervimin()
                && "Ne pritje".equals(statusi)) {
            statusi = "Krijuar";
        }
    }

    public void konfirmoRezervimin() {
        if ("Krijuar".equals(statusi)) {
            statusi = "Konfirmuar";
        }
    }

    public void anuloRezervimin() {
        if ("Krijuar".equals(statusi)
                || "Konfirmuar".equals(statusi)) {
            statusi = "Anuluar";
        }
    }

    public int getRezervimiID() {
        return rezervimiID;
    }

    public LocalDate getDataRezervimit() {
        return dataRezervimit;
    }

    public double getSasiaRezervuar() {
        return sasiaRezervuar;
    }

    public String getGrupiGjakut() {
        return grupiGjakut;
    }

    public String getStatusi() {
        return statusi;
    }
}
