package com.playstore.applicationservice.entity;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import lombok.*;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Application {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long Id;
	private String name;
	@Column(length = 1000)
	private String description;
	private String version;
	private LocalDate releaseDate;
	private double rating;
	private String ownerName;
	private int downloadCount;
	private boolean visible = true;

	@ManyToOne
	@JoinColumn(name = "category_id")
	private Category category;

}
