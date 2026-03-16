package com.playstore.applicationservice.security;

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

				// USERS CAN VIEW APPLICATIONS
				.requestMatchers(HttpMethod.GET, "/applications/**").hasAnyRole("USER", "ADMIN")

				// USERS CAN DOWNLOAD
				.requestMatchers(HttpMethod.PUT, "/applications/*/download").hasAnyRole("USER", "ADMIN")

				// USERS CAN UPDATE RATING (FROM REVIEW SERVICE)
				.requestMatchers(HttpMethod.PUT, "/applications/*/rating").hasAnyRole("USER", "ADMIN")

				// ADMIN ONLY OPERATIONS
				.requestMatchers(HttpMethod.POST, "/applications").hasRole("ADMIN")

				.requestMatchers(HttpMethod.PUT, "/applications/**").hasRole("ADMIN")

				.requestMatchers(HttpMethod.DELETE, "/applications/**").hasRole("ADMIN")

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