package com.playstore.reviewservice.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.*;

@Entity
@Table(uniqueConstraints = @UniqueConstraint(columnNames = { "applicationId", "username" }))
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Download {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	private long applicationId;
	private String username;
	private String version;
	private String downloadDate;

}
