package com.playstore.reviewservice.dto;

import java.util.List;

import com.playstore.reviewservice.entity.Review;

import lombok.Data;

@Data
public class ApplicationReviewResponse {

	private ApplicationDTO application;
	private List<Review> reviews;

}