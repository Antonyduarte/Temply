CREATE TABLE `appointments` (
    `id` int unsigned NOT NULL AUTO_INCREMENT,
    `user_id` int unsigned NOT NULL,
    `company_id` int unsigned NOT NULL,
    `description` varchar(255) NOT NULL DEFAULT '',
    `appointment_date` date NOT NULL,
    `appointment_time` time NOT NULL,
    `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `status` enum('PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELED', 'EXPIRED') NOT NULL DEFAULT 'PENDING',
    PRIMARY KEY (`id`),
    KEY `idx_appointments_user_id` (`user_id`),
    KEY `idx_appointments_company_id` (`company_id`),
    KEY `idx_appointments_company_schedule` (`company_id`, `appointment_date`, `appointment_time`),
    CONSTRAINT `fk_appointments_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_appointments_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;