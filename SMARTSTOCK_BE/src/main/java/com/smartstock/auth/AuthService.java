package com.smartstock.auth;

import com.smartstock.auth.dto.AuthResponse;
import com.smartstock.auth.dto.LoginRequest;
import com.smartstock.auth.dto.RegisterRequest;
import com.smartstock.auth.dto.UserResponse;
import com.smartstock.common.ApiException;
import com.smartstock.security.JwtService;
import com.smartstock.user.Role;
import com.smartstock.user.User;
import com.smartstock.user.UserRepository;
import com.smartstock.user.UserStatus;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Locale;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String email = normalizeEmail(request.email());

        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ApiException(HttpStatus.CONFLICT, "An account with this email already exists");
        }

        if (!request.password().equals(request.confirmPassword())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Passwords do not match");
        }

        // TEMPORARY: the very first account in the system becomes the super admin.
        // Once the organizations table exists, this becomes "first user of each company".
        boolean firstUser = userRepository.count() == 0;

        User user = new User();
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setCompanyName(request.companyName().trim());
        user.setRole(firstUser ? Role.SUPER_ADMIN : Role.INVENTORY_MANAGER);
        user.setStatus(UserStatus.ACTIVE);

        User saved = userRepository.save(user);
        return issueToken(saved, false);
    }

    @Transactional
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmailIgnoreCase(normalizeEmail(request.email()))
                .orElseThrow(AuthService::invalidCredentials);

        if (user.getStatus() != UserStatus.ACTIVE) {
            throw new ApiException(HttpStatus.FORBIDDEN, "This account is not active");
        }

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw invalidCredentials();
        }

        user.setLastLoginAt(Instant.now());
        userRepository.save(user);

        return issueToken(user, request.rememberMe());
    }

    @Transactional(readOnly = true)
    public UserResponse currentUser(User user) {
        return UserResponse.from(user);
    }

    private AuthResponse issueToken(User user, boolean rememberMe) {
        String token = jwtService.generateToken(user, rememberMe);
        return AuthResponse.of(token, jwtService.expiresInSeconds(rememberMe), UserResponse.from(user));
    }

    private static String normalizeEmail(String email) {
        return email.trim().toLowerCase(Locale.ROOT);
    }

    private static ApiException invalidCredentials() {
        return new ApiException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
    }
}
