package com.playstore.reviewservice.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.playstore.reviewservice.entity.Download;

public interface DownloadRepository extends JpaRepository<Download, Long> {
	boolean existsByApplicationIdAndUsername(Long applicationId, String username);

	List<Download> findByUsername(String username);

	long countByApplicationId(Long applicationId);

	List<Download> findByApplicationId(Long applicationId);
	
	Download findByApplicationIdAndUsername(Long applicationId, String username);
}
