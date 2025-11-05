package com.hrushant.gowith.services.impl;

import com.hrushant.gowith.dto.authDTOs.LoginUserDTO;
import com.hrushant.gowith.dto.authDTOs.RegisterUserDTO;

public interface UserService {
    RegisterUserDTO registerUser(RegisterUserDTO registerUserDTO);

    boolean authenticate(String username, String password);
}
