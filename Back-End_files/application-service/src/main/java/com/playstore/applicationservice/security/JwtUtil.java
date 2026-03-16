package com.playstore.applicationservice.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;

@Component
public class JwtUtil {

	private final SecretKey key = Keys.hmacShaKeyFor("mysecretkeymysecretkeymysecretkey12345".getBytes());

	public Claims extractClaims(String token) {

		return Jwts.parser().setSigningKey(key).parseClaimsJws(token).getBody();
	}

	public String extractUsername(String token) {
		Claims claims = extractClaims(token);
		return claims.getSubject();
	}

	public String extractRole(String token) {
		Claims claims = extractClaims(token);
		return claims.get("role", String.class);
	}
}