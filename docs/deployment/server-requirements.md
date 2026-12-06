---
title: Server Requirements
description: The minimum WordPress and PHP versions for FluentCommunity, a recommended production server, and the cron setup for background jobs.
---

# Server Requirements

## Minimum Versions

FluentCommunity and FluentCommunity Pro need:

- **WordPress:** 6.0 or later
- **PHP:** 7.4 or later

Both plugins' `readme.txt` files declare these versions. On PHP older than 7.4, the bundled Composer autoloader stops the plugin with a fatal error.

## Recommended Server

The minimum versions are the floor. For a production community, we recommend:

- **PHP:** 8.1 or later
- **MySQL or MariaDB:** a version that still gets security updates, with InnoDB tables
- **Object cache:** Redis, when the community is active (see [Performance Optimization](/deployment/performance-optimization#object-cache))
- **Storage:** SSD or NVMe disks

## Background Jobs

FluentCommunity bundles Action Scheduler 3.9.3 and runs its background work there. It schedules two recurring jobs in the `fluent-community` group:

| Hook | Runs | Work it includes |
| --- | --- | --- |
| `fluent_community_scheduled_hour_jobs` | every hour | checks the email digest schedule, deletes old draft media, opens scheduled course enrollments |
| `fluent_community_daily_jobs` | once a day | removes old notifications, deletes completed and failed `fluent-community` actions older than 7 days, Insights upkeep, (Pro) leaderboard points sync |

Notification emails, digests and (with Pro) scheduled posts run as single Action Scheduler jobs. Action Scheduler processes its queue from WP-Cron, once a minute. WP-Cron runs only when someone visits the site, so on a quiet site these jobs wait for traffic. Use a real server cron instead.

First, turn off the traffic-based WP-Cron in `wp-config.php`:

```php
define('DISABLE_WP_CRON', true);
```

Then add a server cron job that calls WP-Cron every minute:

```bash
* * * * * curl -s "https://example.com/wp-cron.php?doing_wp_cron" > /dev/null 2>&1
```

If WP-CLI is installed on the server, you can run the due events with it instead:

```bash
* * * * * cd /var/www/example.com && wp cron event run --due-now > /dev/null 2>&1
```

To check the queue, open **Tools > Scheduled Actions** in wp-admin and search for the `fluent-community` group. Many past-due pending actions mean the cron job is not running.

## Media Storage

When members upload many images and files, move uploads to remote storage early. <span class="pro-badge">PRO</span> supports:

- [Cloudflare R2](/guides/cloud-storage/cloudflare-r2)
- [Amazon S3](/guides/cloud-storage/amazon-s3)
- [BunnyCDN](/guides/cloud-storage/bunnycdn)

## Sizing

Use this table as a starting point:

| Community size | Starting server |
| --- | --- |
| New or internal community | 2 CPU, 4 GB RAM |
| Growing public community | 4 CPU, 8 GB RAM |
| High traffic or many uploads | 8 or more CPU, 16 GB RAM or more |

The right size depends on how many other plugins run, how much media the site serves, and whether uploads and caching move off the server. The [Benchmarks](/deployment/benchmarks) page shows response times on a 2 CPU, 4 GB server.
