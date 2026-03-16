package com.playstore.applicationservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "REVIEW-SERVICE")
public interface ReviewClient {
	@PostMapping("/reviews/notify-update")
	public void notifyAppUpdate(@RequestParam Long applicationId, @RequestParam String appName, @RequestParam String version);

}
