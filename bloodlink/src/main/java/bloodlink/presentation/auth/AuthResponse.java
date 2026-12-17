package bloodlink.presentation.auth;

public class AuthResponse {

    private String token;
    private String email;
    private String roli;
    private String mesazhi;

    public AuthResponse(String token, String email, String roli, String mesazhi) {
        this.token = token;
        this.email = email;
        this.roli = roli;
        this.mesazhi = mesazhi;
    }

    public String getToken() {
        return token;
    }

    public String getEmail() {
        return email;
    }

    public String getRoli() {
        return roli;
    }

    public String getMesazhi() {
        return mesazhi;
    }
}