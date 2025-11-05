package com.hrushant.gowith.controllers.setupProfileController;


import com.hrushant.gowith.dto.authDTOs.SetupProfileDTO;
import com.hrushant.gowith.entities.User;
import com.hrushant.gowith.services.impl.SetupProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/user/profile")
public class ProfileSetupController {


    @Autowired
    private SetupProfileService setupProfileService;

    @PostMapping("/setup")
    public ResponseEntity<?> setupProfileData(SetupProfileDTO setupProfileDTO)
    {
        User user = setupProfileService.setupProfileData(setupProfileDTO);
        return ResponseEntity.ok(user);
    }


}
