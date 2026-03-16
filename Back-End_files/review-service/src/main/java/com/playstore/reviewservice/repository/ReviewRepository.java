package com.playstore.reviewservice.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.playstore.reviewservice.entity.Review;

import feign.Param;

public interface ReviewRepository extends JpaRepository<Review, Long> {
	List<Review> findByApplicationId(Long applicationId);
	
	boolean existsByApplicationIdAndUsername(Long applicationId, String username);
	
	@Query("SELECT AVG(r.rating) FROM Review r WHERE r.applicationId = :appId")
	Double getAverageRating(@Param("appId") Long appId);
}
