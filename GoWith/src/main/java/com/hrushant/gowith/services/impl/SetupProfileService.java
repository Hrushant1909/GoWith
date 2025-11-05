package com.hrushant.gowith.services.impl;

import com.hrushant.gowith.dto.authDTOs.SetupProfileDTO;
import com.hrushant.gowith.entities.User;

public interface SetupProfileService {
    User setupProfileData(SetupProfileDTO setupProfileDTO);
}
