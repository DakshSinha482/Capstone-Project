package com.playstore.reviewservice.dto;

import lombok.Data;

@Data
public class ReviewRequest {
	private Long applicationId;
	private String username;
	private int rating;
	private String comment;
	
	

}
