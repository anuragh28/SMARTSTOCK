package com.smartstock.auth.dto;

import com.smartstock.user.User;

public record UserResponse(
        Long id,
        String fullName,
        String email,
        String companyName,
        String role,
        String status
) {
    public static UserResponse from(User user) {
        return new UserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getCompanyName(),
                user.getRole().name(),
                user.getStatus().name()
        );
    }
}
