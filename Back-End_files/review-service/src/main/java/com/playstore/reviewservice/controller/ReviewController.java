package com.playstore.reviewservice.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.playstore.reviewservice.dto.ApplicationReviewResponse;
import com.playstore.reviewservice.dto.ReviewRequest;
import com.playstore.reviewservice.entity.Download;
import com.playstore.reviewservice.entity.Notification;
import com.playstore.reviewservice.entity.Review;
import com.playstore.reviewservice.service.ReviewService;

@RestController
@RequestMapping("/reviews")
public class ReviewController {
	@Autowired
	ReviewService service;

	@PostMapping
	public Review submitReview(@RequestBody ReviewRequest request) {
		return service.submitReview(request);
	}

	@GetMapping("/application/{id}")
	public List<Review> getReviewByApplicationId(@PathVariable Long id) {
		return service.getReviewByAppId(id);
	}

	@GetMapping("/application/{id}/details")
	public ApplicationReviewResponse getApplicationWithReviews(@PathVariable Long id) {
		return service.getApplicationWithReviews(id);
	}

	@PostMapping("/download/{appId}")
	public Download recordDownload(@PathVariable Long appId) {
		return service.saveDownload(appId);
	}

	@GetMapping("/downloads")
	public List<Download> getUserDownloads() {
		return service.getUserDownloads();
	}

	@GetMapping("/download/application/{appId}")
	public long getApplicationDownloads(@PathVariable Long appId) {
		return service.getDownloadCount(appId);
	}

	@GetMapping("/notifications")
	public List<Notification> getNotifications() {

		return service.getUserNotifications();
	}
	@PostMapping("/notify-update")
	void notifyAppUpdate(@RequestParam Long applicationId, @RequestParam String appName, @RequestParam String version) {
		service.notifyUsersAppUpdated(applicationId, appName, version);
	}

}
