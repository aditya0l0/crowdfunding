package com.itvedant.crowdfunding.service;

import com.itvedant.crowdfunding.model.User;
import com.itvedant.crowdfunding.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    private final UserRepository repo;
    public UserService(UserRepository repo) { this.repo = repo; }

    public User register(User user) {
        return repo.save(user);
    }

    public User login(String email, String password) {
        User u = repo.findByEmail(email);
        if (u != null && u.getPassword().equals(password)) return u;
        return null;
    }
}
