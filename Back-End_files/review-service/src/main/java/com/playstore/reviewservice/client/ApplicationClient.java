package com.playstore.reviewservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.playstore.reviewservice.dto.ApplicationDTO;

@FeignClient(name = "APPLICATION-SERVICE")
public interface ApplicationClient {

	@GetMapping("/applications/{id}")
	ApplicationDTO getApplicationById(@PathVariable("id") Long id);

	@PutMapping("/applications/{id}/download")
	void incrementDownload(@PathVariable("id") Long id);

	@PutMapping("/applications/{id}/rating")
	void updateApplicationRating(@PathVariable("id") Long id, @RequestParam("rating") double rating);
}