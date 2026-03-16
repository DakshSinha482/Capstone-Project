package com.playstore.applicationservice.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.playstore.applicationservice.client.ReviewClient;
import com.playstore.applicationservice.dto.ApplicationRequest;
import com.playstore.applicationservice.entity.Application;
import com.playstore.applicationservice.entity.Category;
import com.playstore.applicationservice.exception.ResourceNotFoundException;
import com.playstore.applicationservice.repository.ApplicationRepository;
import com.playstore.applicationservice.repository.CategoryRepository;

@Service
public class ApplicationService {

	@Autowired
	CategoryRepository categoryRepo;

	@Autowired
	ApplicationRepository applicationRepo;

	@Autowired
	private ReviewClient reviewClient;

	private boolean isAdmin() {
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();

		return auth.getAuthorities().stream().anyMatch(role -> role.getAuthority().equals("ROLE_ADMIN"));
	}

	public Application createApplication(ApplicationRequest request) {

		Category category = categoryRepo.findById(request.getCategoryId()).orElseThrow();

		Application app = new Application();

		app.setName(request.getName());
		app.setDescription(request.getDescription());
		app.setVersion(request.getVersion());
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		String username = auth.getName();

		app.setOwnerName(username);
		app.setReleaseDate(LocalDate.now());
		app.setDownloadCount(0);
		app.setRating(0);
		app.setVisible(true);
		app.setCategory(category);

		return applicationRepo.save(app);
	}

	public List<Application> getAllApplications() {

		if (isAdmin()) {
			return applicationRepo.findAll();
		}

		return applicationRepo.findByVisibleTrue();
	}

	public Application getApplicationById(Long id) {

		Application app = applicationRepo.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Application not found"));

		if (!app.isVisible() && !isAdmin()) {
			throw new ResourceNotFoundException("Application not available");
		}

		return app;
	}

	public List<Application> searchByName(String name) {

		if (isAdmin()) {
			return applicationRepo.findByNameContainingIgnoreCase(name);
		}

		return applicationRepo.findByNameContainingIgnoreCaseAndVisibleTrue(name);
	}

	public List<Application> getByCategoryType(String category) {

		if (isAdmin()) {
			return applicationRepo.findByCategory_NameIgnoreCase(category);
		}

		return applicationRepo.findByCategory_NameIgnoreCaseAndVisibleTrue(category);
	}

	public List<Application> filterByRating(double rating) {

		if (isAdmin()) {
			return applicationRepo.findByRatingGreaterThanEqual(rating);
		}

		return applicationRepo.findByRatingGreaterThanEqualAndVisibleTrue(rating);
	}

	public List<Application> getTopDownloads() {

		if (isAdmin()) {
			return applicationRepo.findTop5ByOrderByDownloadCountDesc();
		}

		return applicationRepo.findTop5ByVisibleTrueOrderByDownloadCountDesc();
	}

	public List<Application> getTopRated() {

		if (isAdmin()) {
			return applicationRepo.findTop5ByOrderByRatingDesc();
		}

		return applicationRepo.findTop5ByVisibleTrueOrderByRatingDesc();
	}

	public Application updateApplication(Long id, ApplicationRequest request) {

		Application app = applicationRepo.findById(id).orElseThrow();

		Category category = categoryRepo.findById(request.getCategoryId()).orElseThrow();

		app.setName(request.getName());
		app.setDescription(request.getDescription());
		app.setVersion(request.getVersion());
		app.setCategory(category);

		Application updated = applicationRepo.save(app);

		reviewClient.notifyAppUpdate(updated.getId(), updated.getName(), updated.getVersion());
		return updated;
	}

	public Application updateVisibility(Long id, boolean visible) {

		Application app = applicationRepo.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Application not found"));

		app.setVisible(visible);

		return applicationRepo.save(app);
	}

	public void deleteApplication(Long id) {
		applicationRepo.deleteById(id);
	}

	public Application incrementDownload(Long id) {
		Application app = applicationRepo.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Application not found"));
		app.setDownloadCount(app.getDownloadCount() + 1);
		return applicationRepo.save(app);
	}

	public void updateRating(Long id, double rating) {

		Application app = applicationRepo.findById(id).orElseThrow(() -> new RuntimeException("Application not found"));

		app.setRating(rating);

		applicationRepo.save(app);
	}
}