package com.playstore.reviewservice.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.playstore.reviewservice.entity.Notification;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
	List<Notification> findByUsernameIgnoreCaseOrderByCreatedDateDesc(String username);

}
