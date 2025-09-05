// src/main/java/com/example/todo/service/AuthService.java
package com.example.todo.service;

import com.example.todo.dto.LoginRequest;
import com.example.todo.dto.RegisterRequest;
import com.example.todo.entity.User;
import com.example.todo.repository.UserRepository;
import com.example.todo.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository repo;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;

    public Map<String, Object> register(RegisterRequest req) {
        if (repo.findByUsername(req.getUsername()).isPresent())
            throw new RuntimeException("用户名已存在");
        User user = User.builder()
                .username(req.getUsername())
                .password(encoder.encode(req.getPassword()))
                .build();
        repo.save(user);
        return Map.of("username", user.getUsername());
    }

    public Map<String, Object> login(LoginRequest req) {
        User user = repo.findByUsername(req.getUsername())
                .orElseThrow(() -> new RuntimeException("用户不存在"));
        if (!encoder.matches(req.getPassword(), user.getPassword()))
            throw new RuntimeException("密码错误");
        String token = jwtService.generateToken(user);
        return Map.of("token", token,
                "user", Map.of( "username", user.getUsername()));
    }
}