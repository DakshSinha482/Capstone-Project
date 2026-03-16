package com.playstore.userservice.dto;

import lombok.*;

@Getter
@Setter
public class RegisterRequest {
	private String username;
	private String email;
	private String password;
	private String role;

}
