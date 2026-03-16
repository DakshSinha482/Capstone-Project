package com.playstore.applicationservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.playstore.applicationservice.entity.Category;

public interface CategoryRepository extends JpaRepository<Category, Long> {

}
