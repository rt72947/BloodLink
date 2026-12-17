
package bloodlink.presentation.auth;

import bloodlink.application.auth.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> regjistrohu(
            @Valid @RequestBody RegjistrimiRequest request) {

        try {
            String token = authService.regjistrohu(
                    request.getEmri(),
                    request.getMbiemri(),
                    request.getEmail(),
                    request.getPassword()
            );

            return ResponseEntity.status(HttpStatus.CREATED).body(
                    new AuthResponse(
                            token,
                            request.getEmail(),
                            "DHURUES",
                            "Regjistrimi u realizua me sukses."
                    )
            );

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(
                    Map.of("gabimi", e.getMessage())
            );
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> kycu(
            @Valid @RequestBody LoginRequest request) {

        try {
            AuthService.AuthResponseData rezultati = authService.kycu(
                    request.getEmail(),
                    request.getPassword()
            );

            return ResponseEntity.ok(
                    new AuthResponse(
                            rezultati.token(),
                            rezultati.email(),
                            rezultati.roli(),
                            "Kyçja u realizua me sukses."
                    )
            );

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                    Map.of("gabimi", "Email ose password i pasakte.")
            );
        }
    }
    @GetMapping("/me")
public ResponseEntity<Map<String, String>> profili(
        Authentication authentication) {

    String roli = authentication.getAuthorities()
            .stream()
            .findFirst()
            .map(authority -> authority.getAuthority()
                    .replace("ROLE_", ""))
            .orElse("");

    return ResponseEntity.ok(
            Map.of(
                    "email", authentication.getName(),
                    "roli", roli
            )
    );
}
}
