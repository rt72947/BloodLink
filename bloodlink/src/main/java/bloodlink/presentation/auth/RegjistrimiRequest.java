package bloodlink.presentation.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class RegjistrimiRequest {

    @NotBlank(message = "Emri eshte i detyrueshem")
    private String emri;

    @NotBlank(message = "Mbiemri eshte i detyrueshem")
    private String mbiemri;

    @NotBlank(message = "Email eshte i detyrueshem")
    @Email(message = "Email nuk eshte valid")
    private String email;

    @NotBlank(message = "Password eshte i detyrueshem")
    @Size(min = 8, message = "Password duhet te kete se paku 8 karaktere")
    private String password;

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
}