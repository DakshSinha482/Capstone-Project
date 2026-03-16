package com.playstore.userservice.service;

import com.playstore.userservice.entity.User;
import com.playstore.userservice.exception.ResourceNotFoundException;
import com.playstore.userservice.repository.UserRepository;
import com.playstore.userservice.dto.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

	@Autowired
	private UserRepository repo;

	@Autowired
	private AuthenticationManager authManager;

	@Autowired
	private JwtService jwtService;

	@Autowired
	private BCryptPasswordEncoder encoder;

	public User register(RegisterRequest request) {
		
		
		if(repo.existsByUsername(request.getUsername()))
		{
			throw new ResourceNotFoundException("Username already exist.");
		}
		User user = new User();

		user.setUsername(request.getUsername());
		user.setEmail(request.getEmail());
		user.setRole(request.getRole());
		user.setPassword(encoder.encode(request.getPassword()));

		repo.save(user);

		return user;
	}

	public AuthResponse verify(LoginRequest request) {

		Authentication authentication = authManager
				.authenticate(new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));

		if (authentication.isAuthenticated()) {

			User user = repo.findByUsername(request.getUsername())
					.orElseThrow(() -> new ResourceNotFoundException("User not found"));

			String token = jwtService.generateToken(user.getUsername(), user.getRole());

			return new AuthResponse(token, request.getUsername());
		}

		throw new RuntimeException("Login Failed");
	}
}