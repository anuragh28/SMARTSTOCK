package com.smartstock.security;

import com.smartstock.user.User;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.Date;

@Service
public class JwtService {

    private final SecretKey key;
    private final long accessTokenSeconds;
    private final long rememberMeSeconds;

    public JwtService(
            @Value("${app.jwt.secret}") String secret,
            @Value("${app.jwt.access-token-minutes:60}") long accessTokenMinutes,
            @Value("${app.jwt.remember-me-token-days:7}") long rememberMeDays) {

        byte[] bytes = secret.getBytes(StandardCharsets.UTF_8);
        if (bytes.length < 32) {
            throw new IllegalStateException(
                    "app.jwt.secret must be at least 32 bytes (256 bits) long");
        }
        this.key = Keys.hmacShaKeyFor(bytes);
        this.accessTokenSeconds = Duration.ofMinutes(accessTokenMinutes).toSeconds();
        this.rememberMeSeconds = Duration.ofDays(rememberMeDays).toSeconds();
    }

    public String generateToken(User user, boolean rememberMe) {
        Instant now = Instant.now();
        long ttlSeconds = expiresInSeconds(rememberMe);

        return Jwts.builder()
                .subject(String.valueOf(user.getId()))
                .claim("email", user.getEmail())
                .claim("role", user.getRole().name())
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plusSeconds(ttlSeconds)))
                .signWith(key, Jwts.SIG.HS256)
                .compact();
    }

    public long expiresInSeconds(boolean rememberMe) {
        return rememberMe ? rememberMeSeconds : accessTokenSeconds;
    }

    public Claims parse(String token) {
        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }
}
