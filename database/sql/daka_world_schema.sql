-- DaKa World: import into an empty database selected in phpMyAdmin.
-- No user accounts, passwords, listings or enquiries are included.
-- No database name is hardcoded: use the database supplied by your host.
SET NAMES utf8mb4;

CREATE TABLE `users` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(254) NOT NULL,
  `password` varchar(255) NOT NULL,
  `organisation` varchar(120) DEFAULT NULL,
  `role` enum('individual','buyer','supplier','investor','partner','admin') NOT NULL DEFAULT 'individual',
  `status` enum('active','suspended') NOT NULL DEFAULT 'active',
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `listings` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned NOT NULL,
  `title` varchar(160) NOT NULL,
  `description` text NOT NULL,
  `category` varchar(60) NOT NULL,
  `type` enum('sale','rent','wanted','service') NOT NULL,
  `location` varchar(160) NOT NULL,
  `price` decimal(12,2) DEFAULT NULL,
  `image_path` varchar(255) DEFAULT NULL,
  `status` enum('draft','pending','published','rejected','closed') NOT NULL DEFAULT 'draft',
  `review_note` text DEFAULT NULL,
  `published_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `listings_status_published_at_index` (`status`,`published_at`),
  KEY `listings_user_id_created_at_index` (`user_id`,`created_at`),
  KEY `listings_category_index` (`category`),
  CONSTRAINT `listings_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `enquiries` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `sender_id` bigint(20) unsigned DEFAULT NULL,
  `listing_id` bigint(20) unsigned DEFAULT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(254) NOT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `subject` varchar(160) NOT NULL,
  `message` text NOT NULL,
  `status` enum('new','replied','closed') NOT NULL DEFAULT 'new',
  `admin_reply` text DEFAULT NULL,
  `replied_by` bigint(20) unsigned DEFAULT NULL,
  `replied_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `enquiries_listing_id_foreign` (`listing_id`),
  KEY `enquiries_replied_by_foreign` (`replied_by`),
  KEY `enquiries_status_created_at_index` (`status`,`created_at`),
  KEY `enquiries_sender_id_created_at_index` (`sender_id`,`created_at`),
  CONSTRAINT `enquiries_listing_id_foreign` FOREIGN KEY (`listing_id`) REFERENCES `listings` (`id`) ON DELETE SET NULL,
  CONSTRAINT `enquiries_replied_by_foreign` FOREIGN KEY (`replied_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `enquiries_sender_id_foreign` FOREIGN KEY (`sender_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `password_reset_tokens` (
  `email` varchar(254) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `careers` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(160) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `department` varchar(160) NOT NULL,
  `location` varchar(160) NOT NULL,
  `employment_type` enum('Full-time','Part-time','Contract','Internship','Temporary','Volunteer') NOT NULL,
  `short_description` varchar(400) NOT NULL,
  `description` text NOT NULL,
  `responsibilities` text DEFAULT NULL,
  `qualifications` text DEFAULT NULL,
  `requirements` text DEFAULT NULL,
  `application_url` varchar(2048) DEFAULT NULL,
  `application_instructions` text DEFAULT NULL,
  `application_deadline` date DEFAULT NULL,
  `status` enum('draft','published','closed','archived') NOT NULL DEFAULT 'draft',
  `published_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `careers_slug_unique` (`slug`),
  KEY `careers_status_published_at_application_deadline_index` (`status`,`published_at`,`application_deadline`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `migrations` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `migrations` (`migration`, `batch`) VALUES ('2026_12_21_000001_create_users_table', 1);
INSERT INTO `migrations` (`migration`, `batch`) VALUES ('2026_12_21_000002_create_listings_table', 1);
INSERT INTO `migrations` (`migration`, `batch`) VALUES ('2026_12_21_000003_create_enquiries_table', 1);
INSERT INTO `migrations` (`migration`, `batch`) VALUES ('2026_12_21_000004_create_password_reset_tokens_table', 1);
INSERT INTO `migrations` (`migration`, `batch`) VALUES ('2026_12_22_000001_create_careers_table', 2);
