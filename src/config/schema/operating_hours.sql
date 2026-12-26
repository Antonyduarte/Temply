CREATE TABLE `operating_hours` (
    `id` int unsigned NOT NULL AUTO_INCREMENT,
    `company_id` int unsigned NOT NULL,
    `day_of_week` tinyint unsigned NOT NULL,
    `opening_time` time DEFAULT NULL,
    `closing_time` time DEFAULT NULL,
    `is_closed` boolean NOT NULL DEFAULT FALSE,
    `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uq_operating_hours_company_day` (`company_id`, `day_of_week`),
    CONSTRAINT `fk_operating_hours_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;