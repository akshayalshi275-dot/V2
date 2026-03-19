package com.cms.repository;

import com.cms.entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository for Role entity
 */
@Repository
public interface RoleRepository extends JpaRepository<Role, java.util.UUID> {

    /**
     * Find role by name
     */
    Optional<Role> findByName(String name);

    /**
     * Check if role name exists
     */
    boolean existsByName(String name);

    /**
     * Find role by name ignoring case
     */
    Optional<Role> findByNameIgnoreCase(String name);

    /**
     * Check if role name exists ignoring case
     */
    boolean existsByNameIgnoreCase(String name);

    /**
     * Find all roles ordered by name
     */
    @Query("SELECT r FROM Role r ORDER BY r.name")
    java.util.List<Role> findAllOrderByName();
}
