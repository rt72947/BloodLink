
package bloodlink.application.auth;

import bloodlink.data.auth.PerdoruesiRepository;
import bloodlink.domain.auth.Perdoruesi;
import bloodlink.domain.auth.Roli;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final PerdoruesiRepository perdoruesiRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthService(
            PerdoruesiRepository perdoruesiRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtService jwtService) {

        this.perdoruesiRepository = perdoruesiRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    public String regjistrohu(
            String emri,
            String mbiemri,
            String email,
            String password) {

        if (perdoruesiRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("Ky email eshte i regjistruar.");
        }

        Perdoruesi perdoruesi = new Perdoruesi();

        perdoruesi.setEmri(emri);
        perdoruesi.setMbiemri(mbiemri);
        perdoruesi.setEmail(email);
        perdoruesi.setPassword(passwordEncoder.encode(password));
        perdoruesi.setRoli(Roli.DHURUES);

        perdoruesiRepository.save(perdoruesi);

        return jwtService.generateToken(email);
    }

    public AuthResponseData kycu(String email, String password) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, password)
        );

        Perdoruesi perdoruesi = perdoruesiRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Perdoruesi nuk u gjet."
                ));

        String token = jwtService.generateToken(email);

        return new AuthResponseData(
                token,
                perdoruesi.getEmail(),
                perdoruesi.getRoli().name()
        );
    }

    public record AuthResponseData(
            String token,
            String email,
            String roli
    ) {
    }
}
