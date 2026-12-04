---
title: "Migrations API"
description: "BuddyBoss and BuddyPress migration discovery, execution, and status polling."
---

# Migrations API

BuddyBoss and BuddyPress migration discovery, execution, and status polling.

## Authentication

Migration routes are registered under `AdminPolicy` and should be treated as administrator-only operations.

## Endpoints

| Method | Path | Edition | Operation | What it does |
| --- | --- | --- | --- | --- |
| `GET` | `/migrations` | Core | [List Available Migrations](/restapi/operations/migrations/list-available-migrations) | Returns the migration sources detected on this site — BuddyBoss or BuddyPress — as an empty list when neither is installed. |
| `GET` | `/migrations/buddypress/config` | Core | [Get Buddypress Migration Config](/restapi/operations/migrations/get-buddypress-migration-config) | Returns everything the migration wizard needs before it starts: the BuddyPress groups with their member counts and migrated state, the source data statistics, and any previously saved progress. |
| `POST` | `/migrations/buddypress/start` | Core | [Start Buddypress Migration](/restapi/operations/migrations/start-buddypress-migration) | Begins a BuddyPress or BuddyBoss migration by importing the groups as spaces and returns the progress record plus the maximum source ids the polling loop needs. |
| `GET` | `/migrations/buddypress/status` | Core | [Get Buddypress Migration Status](/restapi/operations/migrations/get-buddypress-migration-status) | Advances the migration by one time-boxed batch and returns the updated progress record — this endpoint does the work, it does not merely report on it. |
| `GET` | `/migrations/learndash/courses` | Core | [Get Courses](/restapi/operations/migrations/get-courses) | Lists the LearnDash courses on this site with their counts, their migrated state, and the features this site can migrate. |
| `POST` | `/migrations/learndash/courses/{id}/structure` | Core | [Post Migrate Structure](/restapi/operations/migrations/post-migrate-structure) | Migrates one LearnDash course, its sections and its lessons, and returns what the run created and what it left out. |
| `POST` | `/migrations/learndash/courses/{id}/students` | Core | [Post Migrate Students](/restapi/operations/migrations/post-migrate-students) | Migrates one time-boxed batch of the course students and returns the progress the next call needs. |
