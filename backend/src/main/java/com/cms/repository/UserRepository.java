package com.cms.repository;

import com.cms.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

/**
 * Repository for User entity
 */
@Repository
public interface UserRepository extends JpaRepository<User, UUID> {

    /**
     * Find user by username
     */
    Optional<User> findByUsername(String username);

    /**
     * Find user by email
     */
    Optional<User> findByEmail(String email);

    /**
     * Find user by username or email
     */
    Optional<User> findByUsernameOrEmail(String username, String email);

    /**
     * Check if username exists
     */
    boolean existsByUsername(String username);

    /**
     * Check if email exists
     */
    boolean existsByEmail(String email);

    /**
     * Check if username exists excluding specific user ID
     */
    boolean existsByUsernameAndIdNot(String username, UUID id);

    /**
     * Check if email exists excluding specific user ID
     */
    boolean existsByEmailAndIdNot(String email, UUID id);

    /**
     * Update failed login attempts
     */
    @Modifying
    @Query("UPDATE User u SET u.failedAttempts = :attempts WHERE u.id = :userId")
    int updateFailedAttempts(@Param("attempts") int attempts, @Param("userId") UUID userId);

    /**
     * Lock user account
     */
    @Modifying
    @Query("UPDATE User u SET u.isLocked = true WHERE u.id = :userId")
    int lockUser(@Param("userId") UUID userId);

    /**
     * Unlock user account
     */
    @Modifying
    @Query("UPDATE User u SET u.isLocked = false, u.failedAttempts = 0 WHERE u.id = :userId")
    int unlockUser(@Param("userId") UUID userId);

    /**
     * Update last login timestamp
     */
    @Modifying
    @Query("UPDATE User u SET u.lastLogin = CURRENT_TIMESTAMP WHERE u.id = :userId")
    int updateLastLogin(@Param("userId") UUID userId);

    /**
     * Find active users
     */
    @Query("SELECT u FROM User u WHERE u.isActive = true ORDER BY u.firstName, u.lastName")
    java.util.List<User> findActiveUsers();

    /**
     * Find locked users
     */
    @Query("SELECT u FROM User u WHERE u.isLocked = true ORDER BY u.firstName, u.lastName")
    java.util.List<User> findLockedUsers();

    /**
     * Count active users
     */
    @Query("SELECT COUNT(u) FROM User u WHERE u.isActive = true")
    long countActiveUsers();

    /**
     * Count locked users
     */
    @Query("SELECT COUNT(u) FROM User u WHERE u.isLocked = true")
    long countLockedUsers();
}
