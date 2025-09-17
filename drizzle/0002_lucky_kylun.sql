PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_application` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`application_number` text NOT NULL,
	`school_session_name` text NOT NULL,
	`school_session_id` text,
	`status` text DEFAULT 'pending' NOT NULL,
	`has_paid_admission_fees` integer DEFAULT false,
	`first_name` text,
	`middle_name` text,
	`other_names` text,
	`last_name` text,
	`phone_number` text,
	`birth_day` integer,
	`birth_month` text,
	`birth_year` integer,
	`gender` text,
	`state_of_origin` text,
	`lga` text,
	`nationality` text,
	`nin` text,
	`address` text,
	`first_parent_name` text,
	`first_parent_address` text,
	`first_parent_status` text,
	`second_parent_name` text,
	`second_parent_address` text,
	`second_parent_status` text,
	`next_of_kin_name` text,
	`next_of_kin_address` text,
	`next_of_kin_relationship` text,
	`next_of_kin_phone_number` text,
	`course` text,
	`degree_type` text,
	`jamb_reg_number` text,
	`secondary_school_name` text,
	`secondary_school_address` text,
	`secondary_school_graduation_month` text,
	`secondary_school_graduation_year` integer,
	`passport_url` text,
	`birth_certificate_url` text,
	`state_of_origin_url` text,
	`o_level_result_url` text,
	`post_utme_slip_url` text,
	`admission_form_payment_receipt_url` text,
	`created_at` integer DEFAULT (strftime('%s','now')) NOT NULL,
	`updated_at` integer DEFAULT (strftime('%s','now')) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`school_session_id`) REFERENCES `school_session`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
INSERT INTO `__new_application`("id", "user_id", "application_number", "school_session_name", "school_session_id", "status", "has_paid_admission_fees", "first_name", "middle_name", "other_names", "last_name", "phone_number", "birth_day", "birth_month", "birth_year", "gender", "state_of_origin", "lga", "nationality", "nin", "address", "first_parent_name", "first_parent_address", "first_parent_status", "second_parent_name", "second_parent_address", "second_parent_status", "next_of_kin_name", "next_of_kin_address", "next_of_kin_relationship", "next_of_kin_phone_number", "course", "degree_type", "jamb_reg_number", "secondary_school_name", "secondary_school_address", "secondary_school_graduation_month", "secondary_school_graduation_year", "passport_url", "birth_certificate_url", "state_of_origin_url", "o_level_result_url", "post_utme_slip_url", "admission_form_payment_receipt_url", "created_at", "updated_at") SELECT "id", "user_id", "application_number", "school_session_name", "school_session_id", "status", "has_paid_admission_fees", "first_name", "middle_name", "other_names", "last_name", "phone_number", "birth_day", "birth_month", "birth_year", "gender", "state_of_origin", "lga", "nationality", "nin", "address", "first_parent_name", "first_parent_address", "first_parent_status", "second_parent_name", "second_parent_address", "second_parent_status", "next_of_kin_name", "next_of_kin_address", "next_of_kin_relationship", "next_of_kin_phone_number", "course", "degree_type", "jamb_reg_number", "secondary_school_name", "secondary_school_address", "secondary_school_graduation_month", "secondary_school_graduation_year", "passport_url", "birth_certificate_url", "state_of_origin_url", "o_level_result_url", "post_utme_slip_url", "admission_form_payment_receipt_url", "created_at", "updated_at" FROM `application`;--> statement-breakpoint
DROP TABLE `application`;--> statement-breakpoint
ALTER TABLE `__new_application` RENAME TO `application`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE UNIQUE INDEX `application_application_number_unique` ON `application` (`application_number`);--> statement-breakpoint
CREATE UNIQUE INDEX `application_nin_unique` ON `application` (`nin`);--> statement-breakpoint
CREATE UNIQUE INDEX `application_user_session_unique` ON `application` (`user_id`,`school_session_name`);