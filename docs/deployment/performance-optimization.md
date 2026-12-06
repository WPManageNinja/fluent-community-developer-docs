---
title: Performance Optimization
description: Keep a busy FluentCommunity site fast with a server cron, an object cache, remote media storage and a lighter plugin load on portal API requests.
outline: [2, 3]
---

# Performance Optimization

FluentCommunity stores its data in its own `fcom_` tables, serves the portal as a single-page app, and sends slow work to Action Scheduler. Most speed problems on a busy site come from the WordPress setup around it. Make these changes first, in this order:

1. Run WP-Cron from a server cron job, so background jobs do not wait for traffic.
2. Add a persistent object cache such as Redis.
3. Move uploaded media to remote storage when members upload often.
4. Keep the number of active plugins low.

## Background Jobs

FluentCommunity and Pro run this work in Action Scheduler:

- New-post and comment notifications, and their emails
- Email digests
- Scheduled posts <span class="pro-badge">PRO</span>
- Moderation and follower notifications <span class="pro-badge">PRO</span>

When the queue falls behind, members see late notifications and emails first. The portal itself keeps working, so a stuck queue is easy to miss. Set up the server cron as shown on [Server Requirements](/deployment/server-requirements#background-jobs), and check **Tools > Scheduled Actions** for past-due actions in the `fluent-community` group.

FluentCommunity keeps the Action Scheduler tables small by itself. The daily job deletes completed and failed `fluent-community` actions older than 7 days, in batches of 500.

## Object Cache

FluentCommunity caches settings and lookups with `wp_cache_set()` in the `fluent_community` group. Without a persistent object cache, that cache lasts for one request only. With Redis or Memcached, it lasts across requests.

Some caches work only with a persistent object cache:

- Link previews (oEmbed) are cached for one day per URL. Without a persistent object cache, FluentCommunity fetches the preview again each time, so it does not fill `wp_options` with transients. The `fluent_community/oembed_cache_ttl` filter changes the time; return `0` to turn the cache off.
- Insights report cards use the object cache, and fall back to transients without one.

## Media Storage

Remote storage moves upload traffic and disk use off the WordPress server. The server then handles only PHP, database and API work. See [Cloud Storage](/guides/cloud-storage/) <span class="pro-badge">PRO</span> to set it up.

## Loading Fewer Plugins on Portal API Requests

The portal loads its data from the REST API under `wp-json/fluent-community/v2`. WordPress loads every active plugin for each of these requests. On a site with many plugins, a must-use plugin can load only the plugins the portal needs for these requests.

::: warning Test this on a staging site first
A plugin left out of the list does not run on portal API requests. Integrations that hook into FluentCommunity from those plugins stop working there, with no error shown.
:::

Save this file as `wp-content/mu-plugins/fcom-rest-plugins.php`, and change the list to the plugins your portal uses:

```php
<?php
defined('ABSPATH') || exit;

add_filter('option_active_plugins', function ($plugins) {
    $requestUri = isset($_SERVER['REQUEST_URI']) ? (string) $_SERVER['REQUEST_URI'] : '';

    if (strpos($requestUri, '/wp-json/fluent-community/v2/') === false) {
        return $plugins;
    }

    $allowList = [
        'fluent-community/fluent-community.php',
        'fluent-community-pro/fluent-community-pro.php',
        'fluent-smtp/fluent-smtp.php',
        'fluent-crm/fluent-crm.php',
    ];

    return array_values(array_intersect((array) $plugins, $allowList));
});
```

The filter changes only the plugin list WordPress loads for the request. It does not change the saved option. The check matches the default REST URL. It does not match sites with plain permalinks (`?rest_route=`), or sites that set another namespace with the `FLUENT_COMMUNITY_REST_NAMESPACE` constant.
