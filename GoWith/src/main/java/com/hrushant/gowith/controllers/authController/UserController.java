package com.hrushant.gowith.controllers.authController;

import com.hrushant.gowith.dto.authDTOs.LoginUserDTO;
import com.hrushant.gowith.dto.authDTOs.RegisterUserDTO;
import com.hrushant.gowith.services.impl.UserService;
import jakarta.servlet.http.HttpSession;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/user")
public class UserController {

    private static final Logger log = LoggerFactory.getLogger(UserController.class);

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody RegisterUserDTO registerUserDTO) {

        log.info("Received request to register user: {}", registerUserDTO.getEmail());

        try {
            RegisterUserDTO createdUser = userService.registerUser(registerUserDTO);
            log.info("User registered successfully with email: {}", createdUser.getEmail());
            return ResponseEntity.status(HttpStatus.CREATED).body(createdUser);

        } catch (IllegalArgumentException e) {
            log.warn("Registration failed: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());

        } catch (Exception e) {
            log.error("Unexpected error occurred during user registration", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Something went wrong while registering user.");
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginUserDTO loginUserDTO, HttpSession session) {

        log.info("Login attempt for username: {}", loginUserDTO.getUsername());

        try {
            boolean authenticated = userService.authenticate(loginUserDTO.getUsername(), loginUserDTO.getPassword());

            if (authenticated) {
                session.setAttribute("user", loginUserDTO.getUsername());
                log.info("Login successful for user: {}", loginUserDTO.getUsername());
                return ResponseEntity.ok("Login successful!");
            }

            log.warn("Login failed for username: {}", loginUserDTO.getUsername());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials.");

        } catch (Exception e) {
            log.error("Authentication error for username: {}", loginUserDTO.getUsername(), e);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(e.getMessage());
        }
    }

    @GetMapping("/test")
    public ResponseEntity<?> testAPI() {
        return ResponseEntity.ok("Hello!!");
    }
}
