-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: localhost    Database: pms_data
-- ------------------------------------------------------
-- Server version	8.0.42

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
-- Table structure for table `claimdetails`
--

DROP TABLE IF EXISTS `claimdetails`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `claimdetails` (
  `ClaimID` int NOT NULL AUTO_INCREMENT,
  `patient_id` varchar(50) DEFAULT NULL,
  `insurance_id` int DEFAULT NULL,
  `provider_id` int DEFAULT NULL,
  `DateOfService` date DEFAULT NULL,
  `AgingDays` int DEFAULT NULL,
  `Diagnosis1` varchar(50) DEFAULT NULL,
  `Diagnosis2` varchar(50) DEFAULT NULL,
  `Diagnosis3` varchar(50) DEFAULT NULL,
  `CPTCode1` varchar(20) DEFAULT NULL,
  `CPTCode2` varchar(20) DEFAULT NULL,
  `CPTCode3` varchar(20) DEFAULT NULL,
  `TotalAmount` decimal(10,2) DEFAULT NULL,
  `ClaimDate` date DEFAULT NULL,
  `ServiceDate` date DEFAULT NULL,
  `Charges` decimal(10,2) DEFAULT NULL,
  `Balance` decimal(10,2) DEFAULT NULL,
  `Aging` int DEFAULT NULL,
  PRIMARY KEY (`ClaimID`),
  KEY `patient_id` (`patient_id`),
  KEY `insurance_id` (`insurance_id`),
  KEY `provider_id` (`provider_id`),
  CONSTRAINT `claimdetails_ibfk_1` FOREIGN KEY (`patient_id`) REFERENCES `patient_detail` (`patient_id`),
  CONSTRAINT `claimdetails_ibfk_2` FOREIGN KEY (`insurance_id`) REFERENCES `insurance_details` (`insurance_id`),
  CONSTRAINT `claimdetails_ibfk_3` FOREIGN KEY (`provider_id`) REFERENCES `provider_details` (`provider_id`)
) ENGINE=InnoDB AUTO_INCREMENT=90004 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `claimdetails`
--

LOCK TABLES `claimdetails` WRITE;
/*!40000 ALTER TABLE `claimdetails` DISABLE KEYS */;
INSERT INTO `claimdetails` VALUES (90000,'FC0001',1001,2,'2025-01-10',315,'R51','M54.2',NULL,'99213','','',120.50,'2025-11-21','2025-01-10',120.50,120.50,315),(90001,'FC0001',1002,2,'2025-01-10',317,'J15','M54.2','R15','99222','98755','',120.50,'2025-11-23','2025-01-10',120.50,120.50,317),(90002,'FC0002',1003,1,'2025-01-10',318,NULL,'E11.9',NULL,'99213','93000',NULL,185.50,'2025-11-24','2025-01-10',185.50,185.50,43),(90003,'FC0003',1004,2,'2025-01-25',303,'J02.9','R05.1',NULL,'99214','87880','34567',220.00,'2025-11-24','2025-01-25',220.00,220.00,35);
/*!40000 ALTER TABLE `claimdetails` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `insurance_details`
--

DROP TABLE IF EXISTS `insurance_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `insurance_details` (
  `insurance_id` int NOT NULL AUTO_INCREMENT,
  `patient_id` varchar(50) DEFAULT NULL,
  `Payer_Group` varchar(50) DEFAULT NULL,
  `policy_no` varchar(40) DEFAULT NULL,
  `Payer_Name` varchar(100) DEFAULT NULL,
  `Payer_Address_Line_1` varchar(100) DEFAULT NULL,
  `Payer_Address_Line_2` varchar(100) DEFAULT NULL,
  `Payer_City` varchar(50) DEFAULT NULL,
  `Payer_State` char(2) DEFAULT NULL,
  `Payer_ZIP_Code` varchar(10) DEFAULT NULL,
  `Payer_Phone_No` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`insurance_id`),
  KEY `patient_id` (`patient_id`),
  CONSTRAINT `insurance_details_ibfk_1` FOREIGN KEY (`patient_id`) REFERENCES `patient_detail` (`patient_id`)
) ENGINE=InnoDB AUTO_INCREMENT=1005 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `insurance_details`
--

LOCK TABLES `insurance_details` WRITE;
/*!40000 ALTER TABLE `insurance_details` DISABLE KEYS */;
INSERT INTO `insurance_details` VALUES (1001,'FC0001','BlueCross','AET982731','BlueCross BlueShield Texas','400 W Cesar Chavez St','','Austin','TX','78701','800-421-2220'),(1002,'FC0001','BlueCross','JET912731','BlueCross BlueShield Texas','400 W Cesar Chavez St','','Austin','TX','78701','800-421-2220'),(1003,'FC0002','BlueCross PPO','4457329','BlueCross BlueShield','300 Insurance Ave','','Denver','CO','80221','303-555-4400'),(1004,'FC0003','UnitedHealthcare Choice Plus','8823401','UnitedHealthcare','450 Medical Plaza','','San Diego','CA','92108','858-555-0099');
/*!40000 ALTER TABLE `insurance_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `patient_detail`
--

DROP TABLE IF EXISTS `patient_detail`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `patient_detail` (
  `internal_id` int NOT NULL AUTO_INCREMENT,
  `patient_id` varchar(50) DEFAULT NULL,
  `Patient_Name` varchar(50) DEFAULT NULL,
  `Patient_DOB` date DEFAULT NULL,
  `Patient_Address_Line_1` varchar(100) DEFAULT NULL,
  `Patient_Address_Line_2` varchar(100) DEFAULT NULL,
  `Patient_City` varchar(50) DEFAULT NULL,
  `Patient_State` varchar(50) DEFAULT NULL,
  `Patient_ZIP_Code` varchar(20) DEFAULT NULL,
  `Patient_Phone_No` varchar(20) DEFAULT NULL,
  `Group_No` varchar(50) DEFAULT NULL,
  `Subscriber_No` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`internal_id`),
  UNIQUE KEY `patient_id` (`patient_id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `patient_detail`
--

LOCK TABLES `patient_detail` WRITE;
/*!40000 ALTER TABLE `patient_detail` DISABLE KEYS */;
INSERT INTO `patient_detail` VALUES (1,'FC0001','Sarah Collins','1990-07-14','221 Pine Street','Apt 12C','Austin','TX','73301','512-555-9920','GRP102','SUB102299'),(2,'FC0002','Michael Thompson','1982-04-19','789 Oak Ridge Blvd','','Denver','CO','80220','303-555-4482','GRP204','SUB998721'),(3,'FC0003','Sophia Martinez','1990-09-14','1225 Willow Creek Rd','Unit 12','San Diego','CA','92103','619-555-7822','GRP310','SUB445901');
/*!40000 ALTER TABLE `patient_detail` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `provider_details`
--

DROP TABLE IF EXISTS `provider_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `provider_details` (
  `provider_id` int NOT NULL AUTO_INCREMENT,
  `Facility_Name` varchar(100) DEFAULT NULL,
  `Rendering_Provider` varchar(100) DEFAULT NULL,
  `Referring_Provider` varchar(100) DEFAULT NULL,
  `Attending_Provider` varchar(100) DEFAULT NULL,
  `Billing_Address` varchar(150) DEFAULT NULL,
  `Tax_ID` varchar(30) DEFAULT NULL,
  `Group_NPI` varchar(20) DEFAULT NULL,
  `Individual_NPI` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`provider_id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `provider_details`
--

LOCK TABLES `provider_details` WRITE;
/*!40000 ALTER TABLE `provider_details` DISABLE KEYS */;
INSERT INTO `provider_details` VALUES (1,'Chennai Heart & Vascular Clinic','Dr. Priya Sharma, MD','Dr. Michael Reynolds, MD','Dr. Priya Sharma, MD','123 Heartway Blvd, Suite 200, Boston, MA 02118','22-4589213','1417558390','1093758394'),(2,'CIT Medical Center','Dr. Arun Patel, DO','Dr. Laura Chen, MD','Dr. Arun Patel, DO','88 Wellness Drive, Floor 3, Dallas, TX 75201','33-7654321','1871654932','1971654932'),(3,'Sunrise Family Health Clinic','Dr. Emma Watson, NP','Dr. Jacob Miller, MD','Dr. Emma Watson, NP','440 Sunrise Ave, Building A, Seattle, WA 98101','55-9238741','1629457333','1729457333');
/*!40000 ALTER TABLE `provider_details` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-06-13 13:52:09
