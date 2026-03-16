package com.playstore.applicationservice.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.playstore.applicationservice.dto.ApplicationRequest;
import com.playstore.applicationservice.entity.Application;
import com.playstore.applicationservice.service.ApplicationService;

@RestController
@RequestMapping("/applications")
public class ApplicationController {
	@Autowired
	private ApplicationService service;

	@PostMapping
	public Application create(@RequestBody ApplicationRequest request) {
		return service.createApplication(request);
	}

	@GetMapping
	public List<Application> getAll() {
		return service.getAllApplications();
	}

	@GetMapping("/{id}")
	public Application getById(@PathVariable Long id) {
		return service.getApplicationById(id);
	}

	@DeleteMapping("/{id}")
	public void deleteById(@PathVariable Long id) {
		service.deleteApplication(id);
	}

	@GetMapping("/search")
	public List<Application> search(@RequestParam String name) {
		return service.searchByName(name);
	}

	@PutMapping("/{id}")
	public Application update(@PathVariable Long id, @RequestBody ApplicationRequest request) {
		return service.updateApplication(id, request);
	}

	@GetMapping("/category/{category}")
	public List<Application> getByCategory(@PathVariable String category) {
		return service.getByCategoryType(category);
	}

	@GetMapping("/filter/rating")
	public List<Application> filterByRating(@RequestParam double rating) {
		return service.filterByRating(rating);
	}

	@GetMapping("/top-downloads")
	public List<Application> topDownloads() {
		return service.getTopDownloads();
	}

	@GetMapping("/top-rated")
	public List<Application> topRated() {
		return service.getTopRated();
	}

	@PutMapping("/{id}/visibility")
	public Application updateVisibility(@PathVariable Long id, @RequestParam boolean visible) {
		return service.updateVisibility(id, visible);
	}

	@PutMapping("/{id}/download")
	public Application downloadApp(@PathVariable Long id) {
		return service.incrementDownload(id); 	
	}
	
	@PutMapping("/{id}/rating")
	public void updateRating(@PathVariable Long id, @RequestParam double rating) {
	    service.updateRating(id, rating);
	}

}
