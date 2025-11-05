package com.hrushant.gowith.services.impl.impl;

import com.hrushant.gowith.dto.authDTOs.LoginUserDTO;
import com.hrushant.gowith.dto.authDTOs.RegisterUserDTO;
import com.hrushant.gowith.entities.User;
import com.hrushant.gowith.repositories.UserRepository;
import com.hrushant.gowith.services.impl.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {

    private static final Logger log = LoggerFactory.getLogger(UserServiceImpl.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @Override
    public RegisterUserDTO registerUser(RegisterUserDTO registerUserDTO) {

        log.info("Attempting to register user with email: {}", registerUserDTO.getEmail());

        // Check if user exists already
        if (userRepository.existsByEmail(registerUserDTO.getEmail())) {
            log.warn("Registration failed. Email already exists: {}", registerUserDTO.getEmail());
            throw new IllegalArgumentException("Email is already in use.");
        }

        User user = new User();
        user.setUsername(registerUserDTO.getUsername());
        user.setEmail(registerUserDTO.getEmail());
        user.setPassword(passwordEncoder.encode(registerUserDTO.getPassword()));

        User savedUser = userRepository.save(user);

        log.info("Successfully registered new user with id: {}", savedUser.getId());

        // Return DTO but never include password hash in response
        return new RegisterUserDTO(savedUser.getId(), savedUser.getUsername(), savedUser.getEmail(), null);
    }


    @Override
    public boolean authenticate(String username, String rawPassword) {

        log.info("Authentication attempt for username: {}", username);

        Optional<User> userOptional = userRepository.findByUsername(username);

        if (userOptional.isEmpty()) {
            log.error("Authentication failed. Username not found: {}", username);
            throw new UsernameNotFoundException("Username not found.");
        }

        User user = userOptional.get();

        if (!passwordEncoder.matches(rawPassword, user.getPassword())) {
            log.error("Authentication failed. Incorrect password for user: {}", username);
            throw new BadCredentialsException("Invalid password.");
        }

        log.info("User authenticated successfully: {}", username);
        return true;
    }
}
