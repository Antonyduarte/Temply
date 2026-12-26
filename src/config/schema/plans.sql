CREATE TABLE `plans` (
    `id` int unsigned NOT NULL AUTO_INCREMENT,
    `name` enum('BASIC', 'STANDARD', 'PREMIUM') NOT NULL,
    `description` varchar(255) NOT NULL,
    `monthly_price` decimal(10,2) NOT NULL,
    `yearly_price` decimal(10,2) NOT NULL,
    `max_users` int unsigned NOT NULL,
    `max_services` int unsigned NOT NULL,
    `is_active` boolean NOT NULL DEFAULT TRUE,
    `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uq_plans_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;