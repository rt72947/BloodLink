package bloodlink.application.auth;

import bloodlink.data.auth.PerdoruesiRepository;
import bloodlink.domain.auth.Perdoruesi;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class PerdoruesiDetailsService implements UserDetailsService {

    private final PerdoruesiRepository perdoruesiRepository;

    public PerdoruesiDetailsService(PerdoruesiRepository perdoruesiRepository) {
        this.perdoruesiRepository = perdoruesiRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {

        Perdoruesi perdoruesi = perdoruesiRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException(
                        "Perdoruesi nuk u gjet: " + email
                ));

        return User.builder()
                .username(perdoruesi.getEmail())
                .password(perdoruesi.getPassword())
                .roles(perdoruesi.getRoli().name())
                .build();
    }
}