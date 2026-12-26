CREATE TABLE `recovery_codes` (
    `id` int unsigned NOT NULL AUTO_INCREMENT,
    `user_id` int unsigned NOT NULL,
    `code_hash` varchar(255) NOT NULL,
    `expires_at` datetime NOT NULL,
    `used` boolean NOT NULL DEFAULT FALSE,
    `used_at` datetime DEFAULT NULL,
    `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_recovery_codes_user_id` (`user_id`),
    KEY `idx_recovery_codes_code_hash` (`code_hash`),
    CONSTRAINT `fk_recovery_codes_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;