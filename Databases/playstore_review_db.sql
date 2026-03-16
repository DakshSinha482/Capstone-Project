-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: playstore_review_db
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
-- Table structure for table `download`
--

DROP TABLE IF EXISTS `download`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `download` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `application_id` bigint NOT NULL,
  `download_date` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  `version` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKr9jl6s6iuleb09m8qbvbalcl2` (`application_id`,`username`)
) ENGINE=InnoDB AUTO_INCREMENT=37 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `download`
--

LOCK TABLES `download` WRITE;
/*!40000 ALTER TABLE `download` DISABLE KEYS */;
INSERT INTO `download` VALUES (1,5,'2026-03-15','Vansh','1.6'),(3,7,'2026-03-15','Vansh','3.2'),(4,6,'2026-03-15','Vansh','2.0'),(5,2,'2026-03-15','Priya','2.8'),(6,5,'2026-03-15','Priya','1.6'),(7,7,'2026-03-15','Priya','3.4'),(8,8,'2026-03-15','Priya','1.7'),(9,4,'2026-03-15','Priya','1.8'),(10,4,'2026-03-15','Vansh','1.6'),(11,4,'2026-03-16','Harsh','2.1'),(12,6,'2026-03-15','Harsh','2.1'),(13,5,'2026-03-15','Harsh','2.2'),(14,2,'2026-03-15','Harsh','2.8'),(15,7,'2026-03-15','Harsh','3.4'),(16,6,'2026-03-15','Priya','2.1'),(17,8,'2026-03-15','Harsh','1.9'),(18,6,'2026-03-15','Rohit','2.1'),(19,7,'2026-03-15','Rohit','3.4'),(20,6,'2026-03-15','Karan','2.1'),(21,7,'2026-03-15','Karan','3.4'),(22,2,'2026-03-15','Karan','2.8'),(23,8,'2026-03-15','Karan','1.9'),(24,4,'2026-03-15','Karan','2.1'),(25,4,'2026-03-16','Lakshay','2.1'),(26,2,'2026-03-16','Lakshay','2.8'),(27,7,'2026-03-16','Lakshay','3.4'),(28,5,'2026-03-16','Lakshay','2.2'),(29,2,'2026-03-16','Ananya','2.8'),(30,4,'2026-03-16','Ananya','2.1'),(31,7,'2026-03-16','Ananya','3.4'),(32,6,'2026-03-16','Ananya','2.1'),(33,8,'2026-03-16','Ananya','1.9'),(34,7,'2026-03-16','Sanskriti','3.4'),(35,6,'2026-03-16','Sanskriti','2.1'),(36,8,'2026-03-16','Sanskriti','1.9');
/*!40000 ALTER TABLE `download` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notification`
--

DROP TABLE IF EXISTS `notification`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notification` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_date` varchar(255) DEFAULT NULL,
  `message` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=73 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notification`
--

LOCK TABLES `notification` WRITE;
/*!40000 ALTER TABLE `notification` DISABLE KEYS */;
INSERT INTO `notification` VALUES (1,'2026-03-15','Your app Chess Master Pro was downloaded by Priya','admin'),(2,'2026-03-15','Your app English Vocabulary Builder was downloaded by Priya','admin'),(3,'2026-03-15','Your app Note Keeper was downloaded by Priya','admin'),(4,'2026-03-15','Your app Movie Hub was downloaded by Priya','admin'),(5,'2026-03-15','Your app Math Genius was downloaded by Priya','admin'),(6,'2026-03-15','Your app Math Genius was downloaded by Vansh','admin'),(7,'2026-03-15','App Note Keeper has been updated to version 3.0','Priya'),(8,'2026-03-15','App Note Keeper has been updated to version 3.0','Vansh'),(9,'2026-03-15','App Note Keeper has been updated to version 3.2','Priya'),(10,'2026-03-15','App Note Keeper has been updated to version 3.2','Vansh'),(11,'2026-03-15','App Chess Master Pro has been updated to version 2.6','Priya'),(12,'2026-03-15','Your app Math Genius was downloaded by Harsh','admin'),(13,'2026-03-15','App Movie Hub has been updated to version 1.4','Priya'),(14,'2026-03-15','App English Vocabulary Builder has been updated to version 1.6','Priya'),(15,'2026-03-15','App English Vocabulary Builder has been updated to version 1.6','Vansh'),(16,'2026-03-15','Your app Task Manager Pro was downloaded by Harsh','admin'),(17,'2026-03-15','App Math Genius has been updated to version 1.8','Harsh'),(18,'2026-03-15','App Math Genius has been updated to version 1.8','Priya'),(19,'2026-03-15','App Math Genius has been updated to version 1.8','Vansh'),(20,'2026-03-15','App Note Keeper has been updated to version 3.4','Priya'),(21,'2026-03-15','App Note Keeper has been updated to version 3.4','Vansh'),(22,'2026-03-15','App Movie Hub has been updated to version 1.7','Priya'),(23,'2026-03-15','Your app English Vocabulary Builder was downloaded by Harsh','admin'),(24,'2026-03-15','Your app Chess Master Pro was downloaded by Harsh','admin'),(25,'2026-03-15','Your app Note Keeper was downloaded by Harsh','admin'),(26,'2026-03-15','App Chess Master Pro has been updated to version 2.8','Harsh'),(27,'2026-03-15','App Chess Master Pro has been updated to version 2.8','Priya'),(28,'2026-03-15','App English Vocabulary Builder has been updated to version 1.8','Harsh'),(29,'2026-03-15','App English Vocabulary Builder has been updated to version 1.8','Priya'),(30,'2026-03-15','App English Vocabulary Builder has been updated to version 1.8','Vansh'),(31,'2026-03-15','App English Vocabulary Builder has been updated to version 2.2','Harsh'),(32,'2026-03-15','App English Vocabulary Builder has been updated to version 2.2','Priya'),(33,'2026-03-15','App English Vocabulary Builder has been updated to version 2.2','Vansh'),(34,'2026-03-15','App Task Manager Pro has been updated to version 2.1','Harsh'),(35,'2026-03-15','App Task Manager Pro has been updated to version 2.1','Vansh'),(36,'2026-03-15','App Movie Hub has been updated to version 1.9','Priya'),(37,'2026-03-15','App Math Genius has been updated to version 1.8','Harsh'),(38,'2026-03-15','App Math Genius has been updated to version 1.8','Priya'),(39,'2026-03-15','App Math Genius has been updated to version 1.8','Vansh'),(40,'2026-03-15','Your app Task Manager Pro was downloaded by Priya','admin'),(41,'2026-03-15','App Math Genius has been updated to version 2.0','Harsh'),(42,'2026-03-15','App Math Genius has been updated to version 2.0','Priya'),(43,'2026-03-15','App Math Genius has been updated to version 2.0','Vansh'),(44,'2026-03-15','Your app Movie Hub was downloaded by Harsh','admin'),(45,'2026-03-15','Your app Task Manager Pro was downloaded by Rohit','admin'),(46,'2026-03-15','Your app Note Keeper was downloaded by Rohit','admin'),(47,'2026-03-15','App Math Genius has been updated to version 2.0','Harsh'),(48,'2026-03-15','App Math Genius has been updated to version 2.0','Priya'),(49,'2026-03-15','App Math Genius has been updated to version 2.0','Vansh'),(50,'2026-03-15','App English Vocabulary Builder has been updated to version 2.2','Harsh'),(51,'2026-03-15','App English Vocabulary Builder has been updated to version 2.2','Priya'),(52,'2026-03-15','App English Vocabulary Builder has been updated to version 2.2','Vansh'),(53,'2026-03-15','App Math Genius has been updated to version 2.1','Harsh'),(54,'2026-03-15','App Math Genius has been updated to version 2.1','Priya'),(55,'2026-03-15','App Math Genius has been updated to version 2.1','Vansh'),(56,'2026-03-15','Your app Task Manager Pro was downloaded by Karan','admin'),(57,'2026-03-15','Your app Note Keeper was downloaded by Karan','admin'),(58,'2026-03-15','Your app Chess Master Pro was downloaded by Karan','admin'),(59,'2026-03-15','Your app Movie Hub was downloaded by Karan','admin'),(60,'2026-03-15','Your app Math Genius was downloaded by Karan','admin'),(61,'2026-03-16','Your app Math Genius was downloaded by Lakshay','admin'),(62,'2026-03-16','Your app Chess Master Pro was downloaded by Lakshay','admin'),(63,'2026-03-16','Your app Note Keeper was downloaded by Lakshay','admin'),(64,'2026-03-16','Your app English Vocabulary Builder was downloaded by Lakshay','admin'),(65,'2026-03-16','Your app Chess Master Pro was downloaded by Ananya','admin'),(66,'2026-03-16','Your app Math Genius was downloaded by Ananya','admin'),(67,'2026-03-16','Your app Note Keeper was downloaded by Ananya','admin'),(68,'2026-03-16','Your app Task Manager Pro was downloaded by Ananya','admin'),(69,'2026-03-16','Your app Movie Hub was downloaded by Ananya','admin'),(70,'2026-03-16','Your app Note Keeper was downloaded by Sanskriti','admin'),(71,'2026-03-16','Your app Task Manager Pro was downloaded by Sanskriti','admin'),(72,'2026-03-16','Your app Movie Hub was downloaded by Sanskriti','admin');
/*!40000 ALTER TABLE `notification` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reviews`
--

DROP TABLE IF EXISTS `reviews`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reviews` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `application_id` bigint DEFAULT NULL,
  `comment` varchar(255) DEFAULT NULL,
  `rating` int NOT NULL,
  `review_date` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=61 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reviews`
--

LOCK TABLES `reviews` WRITE;
/*!40000 ALTER TABLE `reviews` DISABLE KEYS */;
INSERT INTO `reviews` VALUES (1,2,'Great chess app',5,'2026-03-11','john'),(2,2,'Amazing chess AI, very challenging.',5,'2026-03-11','alex'),(3,2,'Great gameplay but UI could improve.',4,'2026-03-11','maria'),(4,2,'Best chess app I have tried.',5,'2026-03-11','john'),(5,2,'Multiplayer mode works smoothly.',4,'2026-03-11','sam'),(6,2,'Love the AI difficulty levels.',5,'2026-03-11','lisa'),(7,2,'Very good for practicing chess.',4,'2026-03-11','kevin'),(8,2,'Perfect for chess enthusiasts.',5,'2026-03-11','nina'),(9,4,'Good for basic math practice.',3,'2026-03-11','dan'),(10,6,'Helps organize my daily tasks.',4,'2026-03-11','chloe'),(11,6,'Great reminders and scheduling.',5,'2026-03-11','leo'),(12,8,'Good movie recommendations.',3,'2026-03-11','chris'),(13,7,'Perfect note taking app.',5,'2026-03-11','ben'),(14,5,'Simple and effective.',5,'2026-03-11','amelia'),(15,6,'Very useful for planning work.',4,'2026-03-11','grace'),(16,4,'Helpful but could add more quizzes.',3,'2026-03-11','sara'),(17,5,'Helped improve my vocabulary.',5,'2026-03-11','liam'),(18,7,'Cloud sync works well.',4,'2026-03-11','zoe'),(19,6,'Simple and powerful task manager.',5,'2026-03-11','jack'),(20,4,'Fun way to learn math.',4,'2026-03-11','jake'),(21,4,'Interactive and helpful lessons.',4,'2026-03-11','emma'),(22,7,'Fast and lightweight notes.',5,'2026-03-11','ryan'),(23,5,'Very useful for exam preparation.',4,'2026-03-11','ethan'),(24,6,'Improved my productivity.',5,'2026-03-11','aaron'),(25,8,'Nice UI but limited content.',3,'2026-03-11','david'),(26,8,'Decent movie discovery app.',3,'2026-03-11','mark'),(27,5,'Good learning experience.',4,'2026-03-11','noah'),(28,7,'Love the simplicity.',5,'2026-03-11','adam'),(29,4,'Nice UI and easy to understand.',4,'2026-03-11','oliver'),(30,5,'Great quizzes and word lists.',4,'2026-03-11','ava'),(31,4,'Needs more advanced topics.',3,'2026-03-11','tom'),(32,5,'Nice word challenges.',4,'2026-03-11','lucas'),(33,5,'Daily practice feature is great.',5,'2026-03-11','isabella'),(34,8,'Needs better trailer loading speed.',2,'2026-03-11','anna'),(35,7,'Very convenient for quick notes.',4,'2026-03-11','lily'),(36,4,'Decent app for school students.',3,'2026-03-11','mia'),(37,6,'Clean interface and easy to use.',4,'2026-03-11','ella'),(38,8,'Needs performance improvements.',2,'2026-03-11','sophia'),(39,7,'Nice organization features.',4,'2026-03-11','eva'),(40,8,'App crashes sometimes.',2,'2026-03-11','olivia'),(41,8,'Average experience overall.',3,'2026-03-11','jason'),(42,6,'Excellent productivity tool.',5,'2026-03-11','harry'),(43,7,'Best note app for daily use.',5,'2026-03-11','max'),(46,4,'Good app, would be better if content was made offline.',3,'2026-03-12','Priya'),(47,5,'Could be made offline.',4,'2026-03-12','Priya'),(48,4,'Great learning tool',4,'2026-03-16','Lakshay'),(49,5,'Great Learning app',5,'2026-03-16','Lakshay'),(50,2,'Great app for learners or even 1200+ elo.',5,'2026-03-16','Lakshay'),(51,7,'Friendly UI, that makes you write even small stuff.',5,'2026-03-16','Harsh'),(52,2,'Great lessons and AI supported move review, to improve your game tremendously.',5,'2026-03-16','Harsh'),(53,6,'A great tool to manage task conveniently and in within time, but can be made better, if there were less ads.',4,'2026-03-16','Harsh'),(54,8,'It is a good app after the update, the app crashes rarely.',4,'2026-03-16','Harsh'),(55,5,'Greatly improved my English.',5,'2026-03-16','Harsh'),(56,2,'Makes playing chess so fun.',5,'2026-03-16','Ananya'),(57,4,'Good app for intermediate users and Beginner friendly.',4,'2026-03-16','Ananya'),(58,6,'A nice app to manage important tasks.',4,'2026-03-16','Ananya'),(59,7,'Great app for noting purpose.',5,'2026-03-16','Ananya'),(60,8,'Can catch new release movies in OTT platfoms easily, but the recommendation be made better. ',4,'2026-03-16','Ananya');
/*!40000 ALTER TABLE `reviews` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-16 14:30:43
