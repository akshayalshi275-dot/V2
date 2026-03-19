package com.cms.service;

import com.cms.dto.LoginRequest;
import com.cms.dto.LoginResponse;
import com.cms.entity.User;
import com.cms.repository.UserRepository;
import com.cms.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Authentication service for handling login/logout operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserDetailsServiceImpl userDetailsService;

    /**
     * Authenticate user and generate tokens
     */
    @Transactional
    public LoginResponse authenticate(LoginRequest loginRequest) {
        try {
            // Authenticate user
            Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                    loginRequest.getUsername(),
                    loginRequest.getPassword()
                )
            );

            // Get user details
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            User user = userRepository.findByUsernameOrEmail(loginRequest.getUsername(), loginRequest.getUsername())
                .orElseThrow(() -> new BadCredentialsException("User not found"));

            // Update last login
            userRepository.updateLastLogin(user.getId());

            // Generate tokens
            String accessToken = jwtUtil.generateAccessToken(userDetails);
            String refreshToken = jwtUtil.generateRefreshToken(userDetails);

            // Extract roles and permissions
            List<String> roles = userDetails.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList());

            List<String> permissions = extractPermissions(user);

            return new LoginResponse(
                accessToken,
                refreshToken,
                jwtUtil.getAccessTokenExpirationInSeconds(),
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getFullName(),
                roles,
                permissions
            );

        } catch (AuthenticationException e) {
            log.error("Authentication failed for user: {}", loginRequest.getUsername(), e);
            
            // Update failed attempts
            handleFailedLogin(loginRequest.getUsername());
            
            throw new BadCredentialsException("Invalid credentials");
        }
    }

    /**
     * Refresh access token using refresh token
     */
    public LoginResponse refreshToken(String refreshToken) {
        if (!jwtUtil.isRefreshToken(refreshToken)) {
            throw new BadCredentialsException("Invalid refresh token");
        }

        String username = jwtUtil.extractUsername(refreshToken);
        UserDetails userDetails = userDetailsService.loadUserByUsername(username);
        User user = userRepository.findByUsername(username)
            .orElseThrow(() -> new BadCredentialsException("User not found"));

        if (!jwtUtil.validateToken(refreshToken, userDetails)) {
            throw new BadCredentialsException("Invalid refresh token");
        }

        // Generate new access token
        String newAccessToken = jwtUtil.generateAccessToken(userDetails);

        // Extract roles and permissions
        List<String> roles = userDetails.getAuthorities().stream()
            .map(GrantedAuthority::getAuthority)
            .collect(Collectors.toList());

        List<String> permissions = extractPermissions(user);

        return new LoginResponse(
            newAccessToken,
            refreshToken, // Keep the same refresh token
            jwtUtil.getAccessTokenExpirationInSeconds(),
            user.getId(),
            user.getUsername(),
            user.getEmail(),
            user.getFullName(),
            roles,
            permissions
        );
    }

    /**
     * Logout user (invalidate tokens)
     */
    public void logout(String accessToken) {
        // In a real implementation, you might want to:
        // 1. Add the token to a blacklist
        // 2. Store the token in Redis with TTL
        // 3. Or use JWT with short expiration time
        
        String username = jwtUtil.extractUsername(accessToken);
        log.info("User {} logged out", username);
    }

    /**
     * Handle failed login attempts
     */
    private void handleFailedLogin(String username) {
        userRepository.findByUsernameOrEmail(username, username)
            .ifPresent(user -> {
                int attempts = user.getFailedAttempts() + 1;
                userRepository.updateFailedAttempts(attempts, user.getId());
                
                // Lock account after 5 failed attempts
                if (attempts >= 5) {
                    userRepository.lockUser(user.getId());
                    log.warn("User account locked due to multiple failed attempts: {}", username);
                }
            });
    }

    /**
     * Extract permissions from user roles
     */
    private List<String> extractPermissions(User user) {
        return user.getRoles().stream()
            .flatMap(role -> {
                // Parse permissions from role JSON (simplified)
                if (role.getPermissions() != null) {
                    try {
                        // For simplicity, return role names as permissions
                        return List.of("ROLE_" + role.getName()).stream();
                    } catch (Exception e) {
                        log.warn("Failed to parse permissions for role: {}", role.getName(), e);
                    }
                }
                return List.<String>of().stream();
            })
            .collect(Collectors.toList());
    }
}
