package com.assessment.backend.controller;
import com.assessment.backend.entity.User;
import com.assessment.backend.service.UserService;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "https://localhost:5173")
public class AuthController {
    private final UserService userService;

    public AuthController (UserService userService){
        this.userService = userService;
    }

    //Registrarton
    @PostMapping("/register")
    public Map<String,Object> register (@RequestBody User user){
        User savedUser = userService.registerUser(user);
        return Map.of(
                "message","Registration Successful",
                "id", savedUser.getId(),
                "name", savedUser.getName(),
                "email", savedUser.getEmail(),
                "role", savedUser.getRole()

        );
    }

    //Login
    @PostMapping("/login")
    public Map<String,Object> login(@RequestBody Map<String,String> data){
        User user = userService.loginUser(
                data.get("email"),
                data.get("password")
        );
        return Map.of(
                "message", "Login successful",
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "role", user.getRole()
        );
    }
}
