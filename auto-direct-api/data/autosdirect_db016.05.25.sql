-- MySQL Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema mydb
-- -----------------------------------------------------
-- -----------------------------------------------------
-- Schema autos-direct
-- -----------------------------------------------------
DROP SCHEMA IF EXISTS `autos-direct` ;

-- -----------------------------------------------------
-- Schema autos-direct
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `autos-direct` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci ;
USE `autos-direct` ;

-- -----------------------------------------------------
-- Table `autos-direct`.`users`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`users` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`users` (
  `userID` VARCHAR(36) NOT NULL,
  `firstName` VARCHAR(45) NOT NULL,
  `lastName` VARCHAR(45) NOT NULL,
  `emailAddress` VARCHAR(45) NOT NULL,
  `passwordHash` VARCHAR(60) NOT NULL,
  `phone` VARCHAR(45) NOT NULL,
  `createdTime` DATETIME NOT NULL,
  `streetNo` VARCHAR(45) NOT NULL,
  `streetName` VARCHAR(45) NOT NULL,
  `suburb` VARCHAR(45) NOT NULL,
  `postcode` INT NOT NULL,
  PRIMARY KEY (`userID`),
  UNIQUE INDEX `emailAddress-UNIQUE` (`emailAddress` ASC) VISIBLE)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`employees`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`employees` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`employees` (
  `employeeID` VARCHAR(36) NOT NULL,
  `userID` VARCHAR(36) NOT NULL,
  `title` VARCHAR(45) NULL DEFAULT NULL,
  `department` VARCHAR(45) NULL DEFAULT NULL,
  PRIMARY KEY (`employeeID`),
  INDEX `userID-idx` (`userID` ASC) VISIBLE,
  CONSTRAINT `employees-userID`
    FOREIGN KEY (`userID`)
    REFERENCES `autos-direct`.`users` (`userID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`manufacturers`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`manufacturers` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`manufacturers` (
  `manufacturerID` VARCHAR(36) NOT NULL,
  `manufacturerName` VARCHAR(45) NOT NULL,
  `ABN` VARCHAR(45) NOT NULL,
  PRIMARY KEY (`manufacturerID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`makes`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`makes` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`makes` (
  `makeID` VARCHAR(36) NOT NULL,
  `manufacturerID` VARCHAR(36) NOT NULL,
  `makeName` VARCHAR(45) NOT NULL,
  PRIMARY KEY (`makeID`),
  INDEX `manufacturerID-idx` (`manufacturerID` ASC) VISIBLE,
  CONSTRAINT `makes-manufacturerID`
    FOREIGN KEY (`manufacturerID`)
    REFERENCES `autos-direct`.`manufacturers` (`manufacturerID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`vehicles`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`vehicles` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`vehicles` (
  `vehicleID` VARCHAR(36) NOT NULL,
  `makeID` VARCHAR(36) NOT NULL,
  `modelName` VARCHAR(45) NOT NULL,
  `bodyType` VARCHAR(45) NOT NULL,
  `fuel` VARCHAR(45) NOT NULL,
  `driveType` VARCHAR(45) NOT NULL,
  `cylinders` INT NOT NULL,
  `doors` INT NOT NULL,
  `description` LONGTEXT NOT NULL,
  `price` FLOAT NOT NULL DEFAULT '0',
  `colour` VARCHAR(45) NOT NULL,
  `transmission` VARCHAR(45) NOT NULL,
  `approvalStatus` ENUM('Approved', 'Pending Approval', 'Denied') NOT NULL,
  PRIMARY KEY (`vehicleID`),
  INDEX `makeID-idx` (`makeID` ASC) VISIBLE,
  CONSTRAINT `vehicles-makeID`
    FOREIGN KEY (`makeID`)
    REFERENCES `autos-direct`.`makes` (`makeID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`advice_requests`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`advice_requests` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`advice_requests` (
  `requestID` VARCHAR(36) NOT NULL,
  `requester` VARCHAR(36) NOT NULL,
  `employee` VARCHAR(36) NULL DEFAULT NULL,
  `vehicle` VARCHAR(36) NOT NULL,
  `status` ENUM('Pending', 'In Progress', 'Completed', 'Cancelled') NOT NULL,
  `description` LONGTEXT NOT NULL,
  PRIMARY KEY (`requestID`),
  INDEX `requesterID-idx` (`requester` ASC) VISIBLE,
  INDEX `employeeID-idx` (`employee` ASC) VISIBLE,
  INDEX `vehicleID-idx` (`vehicle` ASC) VISIBLE,
  CONSTRAINT `adviceRequests-employeeID`
    FOREIGN KEY (`employee`)
    REFERENCES `autos-direct`.`employees` (`employeeID`),
  CONSTRAINT `adviceRequests-requesterID`
    FOREIGN KEY (`requester`)
    REFERENCES `autos-direct`.`users` (`userID`),
  CONSTRAINT `adviceRequests-vehicleID`
    FOREIGN KEY (`vehicle`)
    REFERENCES `autos-direct`.`vehicles` (`vehicleID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`bank_details`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`bank_details` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`bank_details` (
  `detailsID` VARCHAR(36) NOT NULL,
  `manufacturerID` VARCHAR(36) NOT NULL,
  `BSB` VARCHAR(45) NOT NULL,
  `ACC` VARCHAR(45) NOT NULL,
  PRIMARY KEY (`detailsID`),
  INDEX `manufacturerID-idx` (`manufacturerID` ASC) VISIBLE,
  CONSTRAINT `bankDetails-manufacturerID`
    FOREIGN KEY (`manufacturerID`)
    REFERENCES `autos-direct`.`manufacturers` (`manufacturerID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`dealers`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`dealers` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`dealers` (
  `dealerID` VARCHAR(36) NOT NULL,
  `manufacturer` VARCHAR(36) NOT NULL,
  `dealerName` VARCHAR(45) NOT NULL,
  `streetNo` VARCHAR(45) NOT NULL,
  `streetName` VARCHAR(45) NOT NULL,
  `suburb` VARCHAR(45) NOT NULL,
  `postcode` VARCHAR(45) NOT NULL,
  PRIMARY KEY (`dealerID`),
  INDEX `manufacturerID-idx` (`manufacturer` ASC) VISIBLE,
  CONSTRAINT `dealers-manufacturerID`
    FOREIGN KEY (`manufacturer`)
    REFERENCES `autos-direct`.`manufacturers` (`manufacturerID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`manufacturer_images`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`manufacturer_images` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`manufacturer_images` (
  `imageID` VARCHAR(36) NOT NULL,
  `manufacturer` VARCHAR(36) NOT NULL,
  `path` VARCHAR(60) NOT NULL,
  `uploadedAt` DATETIME NOT NULL,
  PRIMARY KEY (`imageID`),
  INDEX `manufacturer_idx` (`manufacturer` ASC) VISIBLE,
  CONSTRAINT `manufacturer`
    FOREIGN KEY (`manufacturer`)
    REFERENCES `autos-direct`.`manufacturers` (`manufacturerID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`notifications`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`notifications` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`notifications` (
  `notificationID` VARCHAR(36) NOT NULL,
  `userID` VARCHAR(36) NOT NULL,
  `status` ENUM('Read', 'Unread') NOT NULL,
  `date` DATETIME NOT NULL,
  `subject` LONGTEXT NOT NULL,
  `body` LONGTEXT NOT NULL,
  PRIMARY KEY (`notificationID`),
  INDEX `userID-idx` (`userID` ASC) VISIBLE,
  CONSTRAINT `notifications-userID`
    FOREIGN KEY (`userID`)
    REFERENCES `autos-direct`.`users` (`userID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`purchases`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`purchases` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`purchases` (
  `purchaseID` VARCHAR(36) NOT NULL,
  `purchaserID` VARCHAR(36) NOT NULL,
  `vehicleID` VARCHAR(36) NOT NULL,
  `orderPlaced` DATETIME NOT NULL,
  `paymentStatus` ENUM('Unpaid', 'Paid') NOT NULL,
  `paymentDate` DATETIME NULL DEFAULT NULL,
  `deliveryStatus` ENUM('Pending Delivery', 'Delivered') NOT NULL,
  `deliveryDate` DATETIME NULL DEFAULT NULL,
  `notes` LONGTEXT NULL DEFAULT NULL,
  PRIMARY KEY (`purchaseID`),
  INDEX `purchaser-idx` (`purchaserID` ASC) VISIBLE,
  INDEX `vehicleID-idx` (`vehicleID` ASC) VISIBLE,
  CONSTRAINT `purchases-purchaser`
    FOREIGN KEY (`purchaserID`)
    REFERENCES `autos-direct`.`users` (`userID`),
  CONSTRAINT `purchases-vehicleID`
    FOREIGN KEY (`vehicleID`)
    REFERENCES `autos-direct`.`vehicles` (`vehicleID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`roles`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`roles` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`roles` (
  `roleID` VARCHAR(36) NOT NULL,
  `label` VARCHAR(45) NOT NULL,
  PRIMARY KEY (`roleID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`saved_vehicle`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`saved_vehicle` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`saved_vehicle` (
  `savedID` VARCHAR(36) NOT NULL,
  `userID` VARCHAR(36) NOT NULL,
  `vehicleID` VARCHAR(36) NOT NULL,
  `savedAt` DATETIME NOT NULL,
  PRIMARY KEY (`savedID`),
  INDEX `userID-idx` (`userID` ASC) VISIBLE,
  INDEX `vehicleID-idx` (`vehicleID` ASC) VISIBLE,
  CONSTRAINT `savedVehicle-userID`
    FOREIGN KEY (`userID`)
    REFERENCES `autos-direct`.`users` (`userID`),
  CONSTRAINT `savedVehicle-vehicleID`
    FOREIGN KEY (`vehicleID`)
    REFERENCES `autos-direct`.`vehicles` (`vehicleID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`test_drive_bookings`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`test_drive_bookings` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`test_drive_bookings` (
  `bookingID` VARCHAR(36) NOT NULL,
  `userID` VARCHAR(36) NOT NULL,
  `vehicleID` VARCHAR(36) NOT NULL,
  `dealerID` VARCHAR(36) NOT NULL,
  `time` DATETIME NOT NULL,
  `status` ENUM('Pending', 'In Progress', 'Completed', 'Cancelled') NOT NULL,
  `customerNotes` LONGTEXT NULL DEFAULT NULL,
  PRIMARY KEY (`bookingID`),
  INDEX `userID-idx` (`userID` ASC) VISIBLE,
  INDEX `vehicleID-idx` (`vehicleID` ASC) VISIBLE,
  INDEX `dealerID-idx` (`dealerID` ASC) VISIBLE,
  CONSTRAINT `testDriveBookings-dealerID`
    FOREIGN KEY (`dealerID`)
    REFERENCES `autos-direct`.`dealers` (`dealerID`),
  CONSTRAINT `testDriveBookings-userID`
    FOREIGN KEY (`userID`)
    REFERENCES `autos-direct`.`users` (`userID`),
  CONSTRAINT `testDriveBookings-vehicleID`
    FOREIGN KEY (`vehicleID`)
    REFERENCES `autos-direct`.`vehicles` (`vehicleID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`user_images`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`user_images` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`user_images` (
  `imageID` VARCHAR(36) NOT NULL,
  `user` VARCHAR(36) NOT NULL,
  `uploadedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`imageID`),
  INDEX `user_idx` (`user` ASC) VISIBLE,
  CONSTRAINT `user`
    FOREIGN KEY (`user`)
    REFERENCES `autos-direct`.`users` (`userID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`user_roles`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`user_roles` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`user_roles` (
  `userRoleID` VARCHAR(36) NOT NULL,
  `userID` VARCHAR(36) NOT NULL,
  `roleID` VARCHAR(36) NOT NULL,
  `manufacturerID` VARCHAR(36) NULL DEFAULT NULL,
  PRIMARY KEY (`userRoleID`),
  INDEX `roleID-idx` (`roleID` ASC) VISIBLE,
  INDEX `userID-idx` (`userID` ASC) VISIBLE,
  INDEX `manufacturerID-idx` (`manufacturerID` ASC) VISIBLE,
  CONSTRAINT `userRoles-manufacturerID`
    FOREIGN KEY (`manufacturerID`)
    REFERENCES `autos-direct`.`manufacturers` (`manufacturerID`),
  CONSTRAINT `userRoles-roleID`
    FOREIGN KEY (`roleID`)
    REFERENCES `autos-direct`.`roles` (`roleID`),
  CONSTRAINT `userRoles-userID`
    FOREIGN KEY (`userID`)
    REFERENCES `autos-direct`.`users` (`userID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;


-- -----------------------------------------------------
-- Table `autos-direct`.`vehicle_images`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `autos-direct`.`vehicle_images` ;

CREATE TABLE IF NOT EXISTS `autos-direct`.`vehicle_images` (
  `imageID` VARCHAR(36) NOT NULL,
  `vehicleID` VARCHAR(36) NOT NULL,
  `path` VARCHAR(100) NOT NULL,
  `imageOrder` INT NOT NULL,
  `altText` VARCHAR(100) NULL DEFAULT NULL,
  `uploadedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`imageID`),
  INDEX `vehicle_idx` (`vehicleID` ASC) VISIBLE,
  CONSTRAINT `vehicle`
    FOREIGN KEY (`vehicleID`)
    REFERENCES `autos-direct`.`vehicles` (`vehicleID`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci;

SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;

INSERT INTO manufacturers (manufacturerID, manufacturerName, ABN)
VALUES 
	('5444c7e1-4e87-48d2-9adf-45430fa3ceb0', 'Fake Motors PTY LTD', '12345678987'),
	('61332e03-d464-4db7-ae9d-1e7020bb7c47', 'Test Motors PTY LTD', '98765432112');

INSERT INTO makes (makeID, manufacturerID, makeName)
VALUES 
	('31cef30a-6d27-41af-b254-c8e1f467608f', '5444c7e1-4e87-48d2-9adf-45430fa3ceb0', 'Fakesubishi'),
	('692c6fe5-7360-4fea-bda1-53198d715629', '61332e03-d464-4db7-ae9d-1e7020bb7c47', 'Testaru'),
	('fd5d0bf8-5081-48dc-ba5c-18628b6e2c00', '61332e03-d464-4db7-ae9d-1e7020bb7c47', 'Testla');

INSERT INTO roles(roleID, label)
VALUES
	('a18e5017-31fe-4f2b-b8c9-428c53e4159f', 'Administrator'),
	('51b08f1e-7858-4f6a-8bae-22da44ad6925', 'Customer'),
	('ffa43c74-e167-428f-8095-913669af4004', 'Dealer'),
	('f717e308-64de-4a7a-a050-892221e982bf', 'Manufacturer')