package com.playstore.applicationservice.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.playstore.applicationservice.entity.Category;
import com.playstore.applicationservice.repository.CategoryRepository;


@RestController
@RequestMapping("/categories")
public class CategoryController {
	@Autowired
	private CategoryRepository categoryRepo;

	@GetMapping
	public List<Category> getAllCategories() {
		return categoryRepo.findAll();
	}

}
