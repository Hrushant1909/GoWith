package com.hrushant.gowith.services.impl.impl;

import com.hrushant.gowith.dto.authDTOs.SetupProfileDTO;
import com.hrushant.gowith.entities.InterestTag;
import com.hrushant.gowith.entities.User;
import com.hrushant.gowith.repositories.InterestTagRepository;
import com.hrushant.gowith.repositories.UserRepository;
import com.hrushant.gowith.services.impl.SetupProfileService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Set;

@Service
public class SetupProfileServiceImpl implements SetupProfileService {

    private static final Logger log = LoggerFactory.getLogger(SetupProfileServiceImpl.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private InterestTagRepository interestTagRepository;

    @Override
    public User setupProfileData(SetupProfileDTO setupProfileDTO) {

        log.info("Attempting to update profile for user: {}", setupProfileDTO.getUsername());

        User user = userRepository.findByUsername(setupProfileDTO.getUsername())
                .orElseThrow(() -> {
                    log.error("User not found for username: {}", setupProfileDTO.getUsername());
                    return new RuntimeException("User not found");
                });




        // Update fields
        user.setName(setupProfileDTO.getName());
        user.setProfilePic(setupProfileDTO.getProfilePic());
        user.setBio(setupProfileDTO.getBio());
        user.setLocation(setupProfileDTO.getLocation());
        user.setInterestTags(setupProfileDTO.getInterestTag());

        User updatedUser = userRepository.save(user);

        log.info("Profile successfully updated for user: {}", user.getUsername());
        return updatedUser;
    }
}
