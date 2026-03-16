	package com.playstore.userservice.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.playstore.userservice.dto.AuthResponse;
import com.playstore.userservice.dto.LoginRequest;
import com.playstore.userservice.dto.RegisterRequest;
import com.playstore.userservice.entity.User;
import com.playstore.userservice.service.AuthService;

@RestController
@RequestMapping("/auth")
public class AuthControler {
	@Autowired
	private AuthService service;

	@PostMapping("/register")
	public User register(@RequestBody RegisterRequest request) {
		return service.register(request);
	}

	@PostMapping("/login")
	public AuthResponse login(@RequestBody LoginRequest request) {
		return service.verify(request);
	}
	@GetMapping("/test")
	public String test(){
	    return "JWT Authentication is Working!";
	}

}
