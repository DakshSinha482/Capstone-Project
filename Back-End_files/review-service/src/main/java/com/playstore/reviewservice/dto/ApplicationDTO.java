package com.playstore.reviewservice.dto;

import lombok.Data;

@Data
public class ApplicationDTO {

	private Long id;
	private String name;
	private String ownerName;
	private String version;
	private CategoryDTO category;
}