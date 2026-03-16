package com.playstore.reviewservice.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import com.playstore.reviewservice.client.ApplicationClient;
import com.playstore.reviewservice.dto.ApplicationDTO;
import com.playstore.reviewservice.dto.ApplicationReviewResponse;
import com.playstore.reviewservice.dto.ReviewRequest;
import com.playstore.reviewservice.entity.Download;
import com.playstore.reviewservice.entity.Notification;
import com.playstore.reviewservice.entity.Review;
import com.playstore.reviewservice.exception.DuplicateResourceException;
import com.playstore.reviewservice.exception.ResourceNotFoundException;
import com.playstore.reviewservice.repository.DownloadRepository;
import com.playstore.reviewservice.repository.NotificationRepository;
import com.playstore.reviewservice.repository.ReviewRepository;

@Service
public class ReviewService {

	@Autowired
	private ReviewRepository reviewRepo;

	@Autowired
	private ApplicationClient applicationClient;

	@Autowired
	private DownloadRepository downloadRepo;

	@Autowired
	private NotificationRepository notificationRepo;

	private boolean isAdmin() {
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		return auth.getAuthorities().stream().anyMatch(role -> role.getAuthority().equals("ROLE_ADMIN"));
	}

	// ---------------- REVIEW ----------------

	public Review submitReview(ReviewRequest request) {

		ApplicationDTO app = applicationClient.getApplicationById(request.getApplicationId());

		if (app == null) {
			throw new ResourceNotFoundException("Application not found with id: " + request.getApplicationId());
		}
		
		// PREVENT DUPLICATE REVIEW
	    boolean alreadyReviewed = reviewRepo.existsByApplicationIdAndUsername(
	            request.getApplicationId(),
	            request.getUsername()
	    );

	    if (alreadyReviewed) {
	        throw new DuplicateResourceException("You have already reviewed this app");
	    }
	    // CREATE REVIEW
		Review review = new Review();
		review.setApplicationId(request.getApplicationId());
		review.setUsername(request.getUsername());
		review.setRating(request.getRating());
		review.setComment(request.getComment());
		review.setReviewDate(LocalDate.now().toString());

		// SAVE REVIEW FIRST
		Review savedReview = reviewRepo.save(review);

		// UPDATE APP RATING (SAFE BLOCK)
		try {

			Double avgRating = reviewRepo.getAverageRating(request.getApplicationId());

			System.out.println("Average rating for app " + request.getApplicationId() + " = " + avgRating);

			if (avgRating != null && avgRating > 0) {

				double rounded = Math.round(avgRating * 10.0) / 10.0;
				System.out.println("Sending rating update to Application Service");
				applicationClient.updateApplicationRating(request.getApplicationId(), rounded);

			}

		} catch (Exception e) {

			System.out.println("Rating update failed: " + e.getMessage());

		}

		return savedReview;
	}

	public List<Review> getReviewByAppId(Long appId) {

		List<Review> reviews = reviewRepo.findByApplicationId(appId);

		if (reviews.isEmpty()) {
			throw new ResourceNotFoundException("No reviews found for application id: " + appId);
		}

		return reviews;
	}

	public ApplicationReviewResponse getApplicationWithReviews(Long appId) {

		ApplicationDTO application = applicationClient.getApplicationById(appId);

		if (application == null) {
			throw new ResourceNotFoundException("Application not found with id: " + appId);
		}

		List<Review> reviews = reviewRepo.findByApplicationId(appId);

		ApplicationReviewResponse response = new ApplicationReviewResponse();
		response.setApplication(application);
		response.setReviews(reviews);

		return response;
	}

	// ---------------- DOWNLOAD / UPDATE ----------------

	public Download saveDownload(Long applicationId) {

		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		String username = auth.getName();

		ApplicationDTO app = applicationClient.getApplicationById(applicationId);

		if (app == null) {
			throw new ResourceNotFoundException("Application not found");
		}

		Download existingDownload = downloadRepo.findByApplicationIdAndUsername(applicationId, username);

		// USER ALREADY INSTALLED APP
		if (existingDownload != null) {

			// SAME VERSION → ALREADY UP TO DATE
			if (existingDownload.getVersion() != null && app.getVersion().equals(existingDownload.getVersion())) {
				throw new DuplicateResourceException("App already downloaded");
			}

			// UPDATE CASE
			System.out.println("Saving version: " + app.getVersion());
			existingDownload.setVersion(app.getVersion());
			existingDownload.setDownloadDate(LocalDate.now().toString());

			return downloadRepo.save(existingDownload);
		}

		// FIRST DOWNLOAD
		Download download = new Download();
		download.setApplicationId(applicationId);
		download.setUsername(username);
		download.setVersion(app.getVersion());
		download.setDownloadDate(LocalDate.now().toString());

		applicationClient.incrementDownload(applicationId);

		Notification notification = new Notification();
		notification.setUsername(app.getOwnerName());
		notification.setMessage("Your app " + app.getName() + " was downloaded by " + username);
		notification.setCreatedDate(LocalDate.now().toString());

		notificationRepo.save(notification);

		return downloadRepo.save(download);
	}

	// ---------------- USER DOWNLOADS ----------------

	public List<Download> getUserDownloads() {

		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		String username = auth.getName();

		return downloadRepo.findByUsername(username);
	}

	public long getDownloadCount(Long applicationId) {
		return downloadRepo.countByApplicationId(applicationId);
	}

	// ---------------- NOTIFICATIONS ----------------

	public List<Notification> getUserNotifications() {

		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		String username = auth.getName();

		if (isAdmin()) {
			return notificationRepo.findAll().stream().filter(n -> !n.getMessage().contains("has been updated"))
					.sorted((a, b) -> b.getCreatedDate().compareTo(a.getCreatedDate())).toList();
		}

		return notificationRepo.findByUsernameIgnoreCaseOrderByCreatedDateDesc(username);
	}

	public void notifyUsersAppUpdated(Long applicationId, String appName, String appNewVersion) {

		List<Download> downloads = downloadRepo.findByApplicationId(applicationId);

		for (Download download : downloads) {

			Notification notification = new Notification();
			notification.setUsername(download.getUsername());
			notification.setMessage("App " + appName + " has been updated to version " + appNewVersion);
			notification.setCreatedDate(LocalDate.now().toString());

			notificationRepo.save(notification);
		}
	}
}