package com.playstore.applicationservice.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.playstore.applicationservice.entity.Application;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
	List<Application> findByVisibleTrue();

	List<Application> findByNameContainingIgnoreCaseAndVisibleTrue(String name);

	List<Application> findByNameContainingIgnoreCase(String name);

	List<Application> findByCategory_NameIgnoreCaseAndVisibleTrue(String name);

	List<Application> findByCategory_NameIgnoreCase(String name);

	List<Application> findByRatingGreaterThanEqualAndVisibleTrue(double rating);

	List<Application> findByRatingGreaterThanEqual(double rating);

	List<Application> findTop5ByVisibleTrueOrderByDownloadCountDesc();

	List<Application> findTop5ByOrderByDownloadCountDesc();

	List<Application> findTop5ByVisibleTrueOrderByRatingDesc();

	List<Application> findTop5ByOrderByRatingDesc();

}
