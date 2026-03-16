package com.playstore.reviewservice.security;

import org.springframework.context.annotation.*;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.*;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

	private final JwtFilter jwtFilter;

	public SecurityConfig(JwtFilter jwtFilter) {
		this.jwtFilter = jwtFilter;
	}

	@Bean
	public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

		http.csrf(csrf -> csrf.disable()).authorizeHttpRequests(auth -> auth

				// USERS CAN WRITE REVIEWS
				.requestMatchers(HttpMethod.POST, "/reviews").hasAnyRole("USER", "ADMIN")

				// USERS CAN DOWNLOAD APPS
				.requestMatchers(HttpMethod.POST, "/reviews/download/**").hasAnyRole("USER", "ADMIN")

				// USERS CAN VIEW THEIR DOWNLOADS
				.requestMatchers(HttpMethod.GET, "/reviews/downloads").hasAnyRole("USER", "ADMIN")

				// USERS CAN VIEW REVIEWS
				.requestMatchers(HttpMethod.GET, "/reviews/application/**").hasAnyRole("USER", "ADMIN")

				// USERS CAN VIEW NOTIFICATIONS
				.requestMatchers(HttpMethod.GET, "/reviews/notifications").hasAnyRole("USER", "ADMIN")

				// ADMIN CAN SEND UPDATE NOTIFICATIONS
				.requestMatchers(HttpMethod.POST, "/reviews/notify-update").hasRole("ADMIN")

				.anyRequest().authenticated());

		http.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

		return http.build();
	}

	@Bean
	public PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder(12);
	}

	@Bean
	public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
		return config.getAuthenticationManager();
	}
}