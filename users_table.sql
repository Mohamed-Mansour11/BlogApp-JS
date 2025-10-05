CREATE TABLE `c43onlineblogapp`.`users` (
    `u_id` INT(11) NOT NULL AUTO_INCREMENT,
    `u_firstName` VARCHAR(250) NOT NULL,
    `u_lastName` VARCHAR(200) NOT NULL,
    `u_email` VARCHAR(200) NOT NULL,
    `u_password` VARCHAR(150) NOT NULL,
    `u_gender` ENUM('male','female') NOT NULL DEFAULT 'male',
    `u_DOB` DATE NULL,
    `u_confirmEmail` BOOLEAN NOT NULL DEFAULT FALSE,
    `u_createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `u_updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`u_id`),
    UNIQUE (`u_email`)
) ENGINE = InnoDB;