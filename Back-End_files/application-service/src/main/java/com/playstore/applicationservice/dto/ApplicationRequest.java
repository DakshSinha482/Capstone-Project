package com.playstore.applicationservice.dto;

import lombok.Data;

@Data
public class ApplicationRequest {
	private String name;
	private String description;
	private String version;
	private Long categoryId;
	private String ownerUsername;

}
