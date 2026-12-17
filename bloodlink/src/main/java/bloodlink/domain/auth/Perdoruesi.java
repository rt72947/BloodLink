
package bloodlink.domain.auth;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "perdoruesit")
public class Perdoruesi {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String emri;

    @Column(nullable = false)
    private String mbiemri;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Roli roli;

    @Column(nullable = false)
    private LocalDateTime dataRegjistrimit;

    public Perdoruesi() {
    }

    @PrePersist
    public void paraRuajtjes() {
        if (dataRegjistrimit == null) {
            dataRegjistrimit = LocalDateTime.now();
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEmri() {
        return emri;
    }

    public void setEmri(String emri) {
        this.emri = emri;
    }

    public String getMbiemri() {
        return mbiemri;
    }

    public void setMbiemri(String mbiemri) {
        this.mbiemri = mbiemri;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Roli getRoli() {
        return roli;
    }

    public void setRoli(Roli roli) {
        this.roli = roli;
    }

    public LocalDateTime getDataRegjistrimit() {
        return dataRegjistrimit;
    }

    public void setDataRegjistrimit(LocalDateTime dataRegjistrimit) {
        this.dataRegjistrimit = dataRegjistrimit;
    }
}
