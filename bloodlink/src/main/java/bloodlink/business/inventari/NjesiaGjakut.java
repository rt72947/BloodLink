
package bloodlink.business.inventari;

import java.time.LocalDate;
import jakarta.persistence.*;

@Entity
@Table(name = "njesite_gjakut")
public class NjesiaGjakut {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int njesiaID;

    private String kodiNjesise;
    private String grupiGjakut;
    private LocalDate dataSkadimit;
    private LocalDate dataShtimit;
    private String statusi;
    private double sasia;

    // Konstruktor pa parametra per JPA
    public NjesiaGjakut() {
    }

    public NjesiaGjakut(String kodiNjesise,
            String grupiGjakut, LocalDate dataShtimit,
            LocalDate dataSkadimit, double sasia) {

        this.kodiNjesise = kodiNjesise;
        this.grupiGjakut = grupiGjakut;
        this.dataShtimit = dataShtimit;
        this.dataSkadimit = dataSkadimit;
        this.sasia = sasia;
        this.statusi = "Disponueshme";
    }

    public boolean kontrolloDisponueshmerine() {
        return sasia > 0
                && "Disponueshme".equals(statusi)
                && kontrolloSkadimin();
    }

    public void rezervoNjesine(double sasiaRezervuar) {

        if (kontrolloDisponueshmerine()
                && sasiaRezervuar > 0
                && sasiaRezervuar <= sasia) {

            sasia -= sasiaRezervuar;

            if (sasia == 0) {
                statusi = "Rezervuar";
            } else {
                statusi = "Disponueshme";
            }
        }
    }

    public boolean kontrolloSkadimin() {
        return dataSkadimit != null
                && dataSkadimit.isAfter(LocalDate.now());
    }

    public int getNjesiaID() {
        return njesiaID;
    }

    public String getKodiNjesise() {
        return kodiNjesise;
    }

    public String getGrupiGjakut() {
        return grupiGjakut;
    }

    public LocalDate getDataSkadimit() {
        return dataSkadimit;
    }

    public LocalDate getDataShtimit() {
        return dataShtimit;
    }

    public String getStatusi() {
        return statusi;
    }

    public double getSasia() {
        return sasia;
    }
}
