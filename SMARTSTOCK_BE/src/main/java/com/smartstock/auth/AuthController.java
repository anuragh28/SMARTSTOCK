package com.smartstock.auth;

import com.smartstock.auth.dto.AuthResponse;
import com.smartstock.auth.dto.LoginRequest;
import com.smartstock.auth.dto.RegisterRequest;
import com.smartstock.auth.dto.UserResponse;
import com.smartstock.user.User;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    /** Registration screen: company + email + password + confirm. */
    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse register(@Valid @RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    /** Login screen: email + password + remember-me. */
    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    /** Returns the authenticated user; requires "Authorization: Bearer <token>". */
    @GetMapping("/me")
    public UserResponse me(@AuthenticationPrincipal User user) {
        return authService.currentUser(user);
    }
}
