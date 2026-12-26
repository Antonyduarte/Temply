CREATE TABLE `subscriptions` (
    `id` int unsigned NOT NULL AUTO_INCREMENT,
    `company_id` int unsigned NOT NULL,
    `plan_id` int unsigned NOT NULL,
    `status` enum('ACTIVE', 'CANCELED', 'EXPIRED') NOT NULL DEFAULT 'ACTIVE',
    `billing_cycle` enum('MONTHLY', 'YEARLY') NOT NULL DEFAULT 'MONTHLY',
    `start_date` date NOT NULL,
    `end_date` date NOT NULL,
    `cancel_at_period_end` boolean NOT NULL DEFAULT FALSE,
    `canceled_at` datetime DEFAULT NULL,
    `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_subscriptions_company_id` (`company_id`),
    KEY `idx_subscriptions_plan_id` (`plan_id`),
    CONSTRAINT `fk_subscriptions_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_subscriptions_plan` FOREIGN KEY (`plan_id`) REFERENCES `plans` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;