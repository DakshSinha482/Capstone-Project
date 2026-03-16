-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: playstore_user_db
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK6dotkott2kjsp8vw4d0m25fb7` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'vansh74@gmail.com','$2a$12$mippFoVFo1R8LXfUqJv8ZuEoZdhNiNEUV2jPRKRUHlTyANMAHtx3a','USER','Vansh'),(3,'rohit.sharma21@gmail.com','$2a$12$6j8TRkJxlgP5gN5JYG5nRe7HkAs6HtpnAc2RQvjzInzBvmvuPxcAS','USER','Rohit'),(4,'ananya.mehta98@gmail.com','$2a$12$DLXElgTdHkPGx2FsIqtVX.3OGZVTzK8JYuOEirSTdv/dJxJkPJBL.','USER','Ananya'),(5,'karan.vadodra27@gmail.com','$2a$12$LFG.Z/9aqiG4HkaPxwUYsOQN95/42WJTjzLx6vwsYt/4GVOjKX4WS','USER','Karan'),(6,'nehakhanna11@gmail.com','$2a$12$ZbHqxoW37dZdtIE1hwa9nOMIYG4BMI1fhMWS91jGAuJxH82Z3keEC','USER','Neha'),(7,'dakshsinha47@playstore.com','$2a$12$aNSLbYFJjihBS/ywiWBR1Od9RuwKVl972LwbsjRYudyAoW6yx5/m2','ADMIN','Daksh'),(8,'priyayadav3001@gmail.com','$2a$12$H4vSJAPanXxEbPPz7atflOJlbFVN/jSgdTVVUwGjfTLMAsIqHV6Q.','USER','Priya'),(9,'harsh47@gmail.com','$2a$12$kXwF0/2oj65tB2nA0bo9D.RwGvtRGXT/SJoObXb.Ts8PxngRnjjlu','USER','Harsh'),(10,'lakshay12@gmail.com','$2a$12$/K6rDwxbpR.ER09aqpwYnuA2M2n44NO0tFZFi8lYrz6l.FdBmaaFC','USER','Lakshay'),(11,'sanskriti1601@gmail.com','$2a$12$WycwzCon5N7.UyGBW.BTq.yCcj0gDs30ZPUvZWV0UEouW8ldObyF.','USER','Sanskriti');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-16 14:31:11
