package com.playstore.userservice.service;

import com.playstore.userservice.entity.User;
import com.playstore.userservice.repository.UserRepository;
import com.playstore.userservice.security.UserPrincipal;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

@Service
public class MyUserDetailsService implements UserDetailsService {

	@Autowired
	private UserRepository repo;

	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {

		User user = repo.findByUsername(username)
				.orElseThrow(() -> new UsernameNotFoundException("User not found with username: "+username));

		return new UserPrincipal(user);
	}
}