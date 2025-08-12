package com.itvedant.crowdfunding.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.itvedant.crowdfunding.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByEmail(String email);
}
