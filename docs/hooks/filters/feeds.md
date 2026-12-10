---
title: "Feeds Filters"
description: "Feeds filter hooks for FluentCommunity."
---

# Feeds Filters

41 unique filter hooks currently map to this category, across 48 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/bookmarks_api_response`](#fluent-community-bookmarks-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:285` |
| [`fluent_community/create_post_default_space`](#fluent-community-create-post-default-space) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:792` |
| [`fluent_community/disable_duplicate_post_check`](#fluent-community-disable-duplicate-post-check) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:903` |
| [`fluent_community/disable_self_post_react`](#fluent-community-disable-self-post-react) | Core | 1 | `fluent-community/app/Http/Controllers/ReactionController.php:130` |
| [`fluent_community/feed_api_response`](#fluent-community-feed-api-response) | Core | 2 | `fluent-community/app/Http/Controllers/FeedsController.php:190` |
| [`fluent_community/feed_general_config`](#fluent-community-feed-general-config) | Core | 2 | `fluent-community/app/Services/FeedsHelper.php:1563` |
| [`fluent_community/feed_links_api_response`](#fluent-community-feed-links-api-response) | Core | 2 | `fluent-community/app/Http/Controllers/FeedsController.php:847` |
| [`fluent_community/feed_oembed_api_response`](#fluent-community-feed-oembed-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:1652` |
| [`fluent_community/feed_seo_title`](#fluent-community-feed-seo-title) | Core | 1 | `fluent-community/app/Services/FeedsHelper.php:1045` |
| [`fluent_community/feed_ticker`](#fluent-community-feed-ticker) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:1342` |
| [`fluent_community/feed_view_json_ld`](#fluent-community-feed-view-json-ld) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:1283` |
| [`fluent_community/feed/filterable_statuses`](#fluent-community-feed-filterable-statuses) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:53` |
| [`fluent_community/feed/human_excerpt`](#fluent-community-feed-human-excerpt) | Core | 1 | `fluent-community/app/Models/Feed.php:626` |
| [`fluent_community/feed/message_required`](#fluent-community-feed-message-required) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:888` |
| [`fluent_community/feed/new_feed_data`](#fluent-community-feed-new-feed-data) | Core | 2 | `fluent-community/app/Http/Controllers/FeedsController.php:380` |
| [`fluent_community/feed/new_feed_data_type_{formContentType}`](#fluent-community-feed-new-feed-data-type-formContentType) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:385` |
| [`fluent_community/feed/new_feed_response`](#fluent-community-feed-new-feed-response) | Core | 2 | `fluent-community/app/Http/Controllers/FeedsController.php:468` |
| [`fluent_community/feed/patch_feed_response`](#fluent-community-feed-patch-feed-response) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:820` |
| [`fluent_community/feed/save_status`](#fluent-community-feed-save-status) | Core | 3 | `fluent-community/app/Http/Controllers/FeedsController.php:306` |
| [`fluent_community/feed/update_data`](#fluent-community-feed-update-data) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:662` |
| [`fluent_community/feed/update_feed_data`](#fluent-community-feed-update-feed-data) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:575` |
| [`fluent_community/feed/update_feed_data_type_{filterType}`](#fluent-community-feed-update-feed-data-type-filterType) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:602` |
| [`fluent_community/feed/update_feed_data_type_document`](#fluent-community-feed-update-feed-data-type-document) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:602` |
| [`fluent_community/feed/update_feed_response`](#fluent-community-feed-update-feed-response) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:749` |
| [`fluent_community/feed/uploaded_feed_medias`](#fluent-community-feed-uploaded-feed-medias) | Core | 1 | `fluent-community/app/Services/FeedsHelper.php:1456` |
| [`fluent_community/feeds_api_response`](#fluent-community-feeds-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:162` |
| [`fluent_community/get_welcome_banner_settings`](#fluent-community-get-welcome-banner-settings) | Core | 1 | `fluent-community/app/Http/Controllers/AdminController.php:652` |
| [`fluent_community/has_global_post`](#fluent-community-has-global-post) | Core | 1 | `fluent-community/app/Services/Helper.php:1005` |
| [`fluent_community/has_post_title`](#fluent-community-has-post-title) | Core | 1 | `fluent-community/app/Functions/Utility.php:719` |
| [`fluent_community/last_activity_date_for_unread_feeds`](#fluent-community-last-activity-date-for-unread-feeds) | Core | 1 | `fluent-community/app/Services/Helper.php:1574` |
| [`fluent_community/max_media_per_post`](#fluent-community-max-media-per-post) | Core | 1 | `fluent-community/app/Services/FeedsHelper.php:210` |
| [`fluent_community/max_post_length`](#fluent-community-max-post-length) | Core | 1 | `fluent-community/app/Services/FeedsHelper.php:189` |
| [`fluent_community/pinned_posts_api_response`](#fluent-community-pinned-posts-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/ActivityController.php:220` |
| [`fluent_community/post_order_options`](#fluent-community-post-order-options) | Core | 1 | `fluent-community/app/Services/Helper.php:3074` |
| [`fluent_community/rate_limit/posts_per_5_minutes`](#fluent-community-rate-limit-posts-per-5-minutes) | Core | 1 | `fluent-community/app/Hooks/Handlers/RateLimitHandler.php:33` |
| [`fluent_community/scheduled_posts_api_response`](#fluent-community-scheduled-posts-api-response) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/SchedulePostsController.php:53` |
| [`fluent_community/space_feed/will_notify_members`](#fluent-community-space-feed-will-notify-members) | Core | 1 | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:779` |
| [`fluent_community/update_welcome_banner_settings`](#fluent-community-update-welcome-banner-settings) | Core | 1 | `fluent-community/app/Http/Controllers/AdminController.php:676` |
| [`fluent_community/welcome_banner_api_response`](#fluent-community-welcome-banner-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:834` |
| [`fluent_community/welcome_banner_for_guests`](#fluent-community-welcome-banner-for-guests) | Core | 1 | `fluent-community/app/Services/Helper.php:2303` |
| [`fluent_community/welcome_banner_for_logged_in`](#fluent-community-welcome-banner-for-logged-in) | Core | 1 | `fluent-community/app/Services/Helper.php:2300` |

<a id="fluent-community-bookmarks-api-response"></a>

## `fluent_community/bookmarks_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the response of the bookmarked-posts listing.

The payload holds a `feeds` block with the usual paging keys. On page one it also holds `last_id`. The listing returns only `published` posts, so it never holds scheduled, pending or unlisted posts, even for moderators.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload with a `feeds` block and, on page one, `last_id`. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:285` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/bookmarks_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/feeds_api_response`](#fluent-community-feeds-api-response)

<a id="fluent-community-create-post-default-space"></a>

## `fluent_community/create_post_default_space`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the space that the post composer selects in advance.

The value reaches the portal as `portal_vars.default_post_space` and is a space slug. The composer uses it only on the all-feeds and profile-feeds routes, and only when no space is chosen yet. It also uses it only if the slug is in the list of spaces the viewer may post in. The composer ignores an invalid or inaccessible slug and shows no error. The special slug `__self__post__` selects the viewer's own profile.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$spaceSlug` | `string` | Slug of the space to select in advance. Empty by default. |

**Return:** `string`: a space slug, or an empty string for no default.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:792` | `''` (string) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/create_post_default_space', function ($spaceSlug) {
    // Change $spaceSlug here...
    return $spaceSlug;
}, 10, 1);
```

**Related:** [`fluent_community/portal_vars`](/hooks/filters/rendering#fluent-community-portal-vars)

<a id="fluent-community-disable-duplicate-post-check"></a>

## `fluent_community/disable_duplicate_post_check`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether the duplicate-post check is skipped for this submission.

By default, the controller refuses a post with "No duplicate post please!" when its trimmed body matches a post by the same author from the last seven days. For a space post, only posts in the same space count. For a profile post, the third argument is `null` and the check covers all the author's posts. The comment check has no time limit but covers one post only.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$skipCheck` | `bool` | Whether to skip the duplicate check. `false` by default. |
| 2 | `$userId` | `int` | The author's user ID. |
| 3 | `$spaceId` | `int` | The target space ID, or `null` for a profile post. |

**Return:** `bool`: a truthy value skips the check and allows the duplicate.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:903` | `false` (bool)<br>`$userId` (int)<br>`$spaceId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/disable_duplicate_post_check', function ($skipCheck, $userId, $spaceId) {
    // Change $skipCheck here, using the other arguments if needed...
    return $skipCheck;
}, 10, 3);
```

**Related:** [`fluent_community/disable_duplicate_comment_check`](/hooks/filters/comments#fluent-community-disable-duplicate-comment-check)

<a id="fluent-community-disable-self-post-react"></a>

## `fluent_community/disable_self_post_react`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether members are blocked from liking their own posts.

The name suggests the block is on by default, but the default is `false`: members may like their own posts. Return `true` to block it. The controller asks the filter only when a member adds a like to a post they wrote. Bookmarks and removals do not reach it. Both REST routes, `react` and `reactions/toggle`, run the same method, so there is one call site.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$disabled` | `bool` | Whether to reject the like. `false` by default. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post being liked, so the rule can depend on the space. |

**Return:** `bool`: `true` to reject the like with an error.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ReactionController.php:130` | `false` (bool)<br>`$feed` (Feed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/disable_self_post_react', function ($disabled, $feed) {
    // Change $disabled here, using the other arguments if needed...
    return $disabled;
}, 10, 2);
```

**Related:** [`fluent_community/disable_self_comment_react`](/hooks/filters/comments#fluent-community-disable-self-comment-react)

<a id="fluent-community-feed-api-response"></a>

## `fluent_community/feed_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Filters the single-post response, for both the read view and the edit view.

`getFeedBySlug()` applies it at two points, and `getFeedById()` calls `getFeedBySlug()`. So every single-post fetch passes through it. The payload shape changes. With `context=edit` it is `{ feed }`, built by `FeedsHelper::transformForEdit()`. Otherwise it is `{ feed, execution_time }`, built by `transformFeed()`. Check which shape you have before you read the feed object.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload: `feed`, plus `execution_time` on the read path. |
| 2 | `$requestData` | `array` | The full request parameters, including `context`. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:190` | `$data` (mixed)<br>`$request->all()` (array) |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:217` | `[ 'feed' => $feed, 'execution_time' => microtime(true) - $start, ]` (array)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/feeds_api_response`](#fluent-community-feeds-api-response) · [`fluent_community/rendering_feed_model`](/hooks/filters/rendering#fluent-community-rendering-feed-model)

<a id="fluent-community-feed-general-config"></a>

## `fluent_community/feed_general_config`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Filters the shared configuration used while posts are transformed for output.

The two call sites pass different trailing arguments. `transformFeed()` passes one `Feed` and the current user ID. `transformFeedsCollection()` passes the whole collection and an array of post IDs. Use the `is_collection` key in the config to tell them apart, not the argument types. For logged-in viewers, a value you set for `interactions` has no effect. The collection path overwrites it for each post from reactions it loaded earlier. The single path overwrites it fully.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$config` | `array` | Transform config: `user_id`, `interactions`, `comment_like_ids`, `is_collection`. |
| 2 | `$feed` | `mixed` | A single `Feed` model, or the `Collection` of posts on the collection path. |
| 3 | `$context` | `mixed` | The current user ID on the single path, or the array of post IDs on the collection path. |

**Return:** The config array. Keep `is_collection` as it is, because the transformer branches on it.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/FeedsHelper.php:1563` | `array (4 keys: user_id, interactions, comment_like_ids, …)` (array)<br>`$feed` (Feed)<br>`$userId` (int) |
| Core | `fluent-community/app/Services/FeedsHelper.php:1620` | `array (4 keys: user_id, interactions, comment_like_ids, …)` (array)<br>`$feeds` (mixed)<br>`$feedIds` (int[]) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed_general_config', function ($config, $feed, $context) {
    // Change $config here, using the other arguments if needed...
    return $config;
}, 10, 3);
```

**Related:** [`fluent_community/rendering_feed_model`](/hooks/filters/rendering#fluent-community-rendering-feed-model)

<a id="fluent-community-feed-links-api-response"></a>

## `fluent_community/feed_links_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Filters the response of the feed custom-links endpoint.

Both branches use the same payload key. Site admins who send a `scope` other than `view` get the raw stored list for the settings screen. That list includes disabled entries and entries with privacy limits. Everyone else, and any request with `scope=view`, gets only the links the current viewer may see. Read `scope` from the second argument if the difference matters.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload with a `links` array. |
| 2 | `$requestData` | `array` | The full request parameters, including `scope`. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:847` | `$data` (mixed)<br>`$request->all()` (array) |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:854` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed_links_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

<a id="fluent-community-feed-oembed-api-response"></a>

## `fluent_community/feed_oembed_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the link-preview response returned for a pasted URL.

The controller applies it only when `RemoteUrlParser` found metadata. A failed or invalid URL returns an error response and never reaches this filter. The `oembed` value is the parser output: `title`, `image`, `description`, `icon`, `type` and `url`. The composer shows it as the preview. On save, the server parses the URL again to build `meta.media_preview`, so this filter does not change the stored preview. To act before the remote request is made, use `fluent_community/preview_metadata_pre_fetch`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload with an `oembed` metadata array. |
| 2 | `$requestData` | `array` | The full request parameters, including `url`. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1652` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed_oembed_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/preview_metadata_pre_fetch`](/hooks/filters/media#fluent-community-preview-metadata-pre-fetch)

<a id="fluent-community-feed-seo-title"></a>

## `fluent_community/feed_seo_title`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/FeedsHelper.php:1045` | `$seoTitle` (mixed)<br>`$feed` (Feed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed_seo_title', function ($seoTitle, $feed) {
    // Change $seoTitle here, using the other arguments if needed...
    return $seoTitle;
}, 10, 2);
```

<a id="fluent-community-feed-ticker"></a>

## `fluent_community/feed_ticker`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the polling payload that the portal uses to refresh feeds and the notification badge.

The SPA polls this endpoint every 45 to 75 seconds in each open session. So callbacks run very often and must be fast. The payload holds `timestamp` and `has_changes`. It holds a `feeds` array of up to 20 change records, each with a fully transformed `feed_data`. It holds a `notifications` block and an unused `spaces` placeholder. It also holds `execution_time`. The `notifications` block holds `unread_count`, `new_items` (the unread notifications since the last check) and `new_count` (their number). A logged-out request returns early and does not reach the filter.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | Ticker payload: `timestamp`, `has_changes`, `feeds`, `notifications`, `spaces`, `execution_time`. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1342` | `$response` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed_ticker', function ($response, $requestData) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 2);
```

**Related:** [`fluent_community/track_activity`](/hooks/actions/members#fluent-community-track-activity)

<a id="fluent-community-feed-view-json-ld"></a>

## `fluent_community/feed_view_json_ld`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Collects the JSON-LD structured data printed in the head of a single post page.

The value starts as an empty array. It is used only when the server renders a post page, so it has no effect when the SPA moves between posts. Core adds nothing to it; Pro's SEO module is the only contributor. If nothing is added, no JSON-LD block is printed. The third argument is the page meta built so far. It already holds the title, description, canonical URL and featured image.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$jsonLd` | `array` | The structured-data graph. Empty by default. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post being rendered. |
| 3 | `$data` | `array` | The head meta built so far: `title`, `og_title`, `description`, `canonical_url`, `featured_image`. |

**Return:** The structured-data array. An empty array prints no JSON-LD block.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:1283` | `[]` (array)<br>`$feed` (Feed)<br>`$data` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed_view_json_ld', function ($jsonLd, $feed, $data) {
    // Change $jsonLd here, using the other arguments if needed...
    return $jsonLd;
}, 10, 3);
```

<a id="fluent-community-feed-filterable-statuses"></a>

## `fluent_community/feed/filterable_statuses`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters which post statuses a caller may request by name in the feed listing.

The default is an empty array, so core accepts no status filter. The free plugin always uses the default scope, which follows moderation rules. Pro adds `published`, `unlisted`, `pending` and `scheduled`. The controller matches the requested status with a strict `in_array()`, so return plain strings. Only moderators, and members viewing their own profile feed, can use a status filter. Everyone else gets the default scope with no error.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$statuses` | `array` | Allowed status strings. Empty by default. |

**Return:** `array`: a flat list of status strings, compared strictly with the requested `status`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:53` | `[]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed/filterable_statuses', function ($statuses) {
    // Change $statuses here...
    return $statuses;
}, 10, 1);
```

**Related:** [`fluent_community/feed/save_status`](#fluent-community-feed-save-status)

<a id="fluent-community-feed-human-excerpt"></a>

## `fluent_community/feed/human_excerpt`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the short plain-text excerpt of a post.

The excerpt comes from the post title. When the post has no title, it comes from the message. It is cut to `$length` characters (40 by default). Emails, notifications and the moderation lists all read it, so a change here shows in several places.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$excerpt` | `string` | The excerpt that core built. |
| 2 | `$feed` | `Feed` | The post. |
| 3 | `$length` | `int` | The requested length in characters. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Models/Feed.php:626` | `$excerpt` (mixed)<br>`$this` (mixed)<br>`$length` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed/human_excerpt', function ($excerpt, $feed, $length) {
    // Change $excerpt here, using the other arguments if needed...
    return $excerpt;
}, 10, 3);
```

<a id="fluent-community-feed-message-required"></a>

## `fluent_community/feed/message_required`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Decides whether a post must have a message, so a content type can allow an empty one.

The default is true, and core tests only whether the value is truthy. The third argument is the existing post on an edit and null on a create. Use it to tell the two apart. On a create, space resolution has not run yet, so the request has only the raw `space` slug. On an edit, this runs before the permission check. So the existing post is not yet known to belong to the caller. A message of only whitespace or HTML entities counts as empty. An allowed empty message also turns off duplicate detection for that post.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$required` | `bool` | Whether a message is required. True by default. |
| 2 | `$requestData` | `array` | The raw request payload, before sanitizing. |
| 3 | `$existingFeed` | `\FluentCommunity\App\Models\Feed&#124;null` | The stored post on an edit, null on a create. |

**Return:** `bool`: tested for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:888` | `true` (bool)<br>`$data` (mixed)<br>`$existingFeed` (Feed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed/message_required', function ($required, $requestData, $existingFeed) {
    // Change $required here, using the other arguments if needed...
    return $required;
}, 10, 3);
```

<a id="fluent-community-feed-new-feed-data"></a>

## `fluent_community/feed/new_feed_data`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Filters the attribute array that a new post is created from.

This is the main filter before a post is saved. Both `FeedsController::store()` and `FeedsHelper::createFeed()` apply it. At this point `message_rendered`, `meta` and the mention IDs are set, and media is resolved. So a change to `message` alone does not change what readers see. Return a `WP_Error` to stop the save. The controller sends its message and error data to the client; `FeedsHelper::createFeed()` returns it to the caller. Pro's moderation and post-scheduling handlers both use this filter. The scheduling handler sets `status` to `scheduled`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The attributes to create the post with: `message`, `message_rendered`, `status`, `space_id`, `content_type`, `meta` and others. |
| 2 | `$requestData` | `array` | The full request payload. It holds `is_admin` on the controller path. |

**Return:** `array`: the attribute map, or a `WP_Error` to reject the post.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:380` | `$data` (mixed)<br>`$requestData` (array) |
| Core | `fluent-community/app/Services/FeedsHelper.php:881` | `$feedData` (mixed)<br>`$allData` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed/new_feed_data', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/feed/new_feed_data_type_{formContentType}`](#fluent-community-feed-new-feed-data-type-formContentType) · [`fluent_community/feed/update_feed_data`](#fluent-community-feed-update-feed-data)

<a id="fluent-community-feed-new-feed-data-type-formContentType"></a>

## `fluent_community/feed/new_feed_data_type_{formContentType}`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters a new post's attributes for one content type, after `fluent_community/feed/new_feed_data`.

The controller applies it right after the generic filter, and only when the request has a non-empty `content_type`. The names in use are `fluent_community/feed/new_feed_data_type_document` and `..._survey`. It follows the same `WP_Error` rule as the generic filter. The Document Library uses that to reject a post whose documents fail validation. The Document Library registers at priority 1, so it runs before other callbacks.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The attributes to create the post with, as the generic filter returned them. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the attribute map, or a `WP_Error` to reject the post.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:385` | `$data` (mixed)<br>`$requestData` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed/new_feed_data_type_{formContentType}', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/feed/new_feed_data`](#fluent-community-feed-new-feed-data)

<a id="fluent-community-feed-new-feed-response"></a>

## `fluent_community/feed/new_feed_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Filters the response returned after a post is created.

The controller applies it when the post goes live and when moderation holds the post. It does not apply it to a scheduled post: that branch returns early with an unfiltered payload that holds `scheduled_at`. The `message` key is the text the composer shows. Pro changes it for unlisted posts and for posts that moderation holds. Most response filters pass the request data second. This one passes the `Feed` model second and the request data third.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | Response payload: `feed`, `message`, `last_fetched_timestamp`. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post that was created. |
| 3 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:468` | `array (3 keys: feed, message, last_fetched_timestamp)` (array)<br>`$feed` (Feed)<br>`$request->all()` (array) |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:485` | `array (3 keys: feed, message, last_fetched_timestamp)` (array)<br>`$feed` (Feed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed/new_feed_response', function ($response, $feed, $requestData) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 3);
```

**Related:** [`fluent_community/feed/update_feed_response`](#fluent-community-feed-update-feed-response) · [`fluent_community/feed/patch_feed_response`](#fluent-community-feed-patch-feed-response)

<a id="fluent-community-feed-patch-feed-response"></a>

## `fluent_community/feed/patch_feed_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the response of the small post-patch endpoint.

The patch endpoint changes only `is_sticky`, `priority` and `comments_disabled`, plus `status` for the list/unlist toggle. Only moderators may set `is_sticky` and `priority`; other callers can set `comments_disabled` only. Only global community moderators can list or unlist, and only between `published` and `unlisted`. The `feed` in the payload is the raw model, not a transformed post. So it does not hold the interaction and permission keys that the SPA gets elsewhere. The controller applies the filter even when nothing changed.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | Response payload: `feed` (raw model) and `message`. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post after the patch. |
| 3 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:820` | `[ 'feed' => $feed, 'message' => __('Feed updated', 'fluent-community'), ]` (array)<br>`$feed` (Feed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed/patch_feed_response', function ($response, $feed, $requestData) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 3);
```

**Related:** [`fluent_community/feed/update_feed_response`](#fluent-community-feed-update-feed-response)

<a id="fluent-community-feed-save-status"></a>

## `fluent_community/feed/save_status`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Filters the status that a post is about to be saved with.

There are three call sites with different inputs. On create, the incoming value is always `published` and the third argument is `null`. On update, the filter runs only when a moderator sends a `status` among `published`, `unlisted`, `scheduled` and `pending`. In the patch endpoint, it runs only when a global moderator lists or unlists a `published` or `unlisted` post. On update and patch, the incoming value is the requested status. A request for `unlisted` passes the post's current status instead. The third argument is the existing post. Pro uses the filter to apply `unlisted`. The controller writes the returned string to the column without validation.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$status` | `string` | The status to save. `published` on create. |
| 2 | `$requestData` | `array` | The full request payload, including the requested `status`. |
| 3 | `$existingFeed` | `\FluentCommunity\App\Models\Feed` | The post being edited, or `null` on create. |

**Return:** `string`: the status. Core does not check it against a list, so an unknown value is stored and hides the post.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:306` | `$data['status']` (array)<br>`$requestData` (array)<br>`null` (mixed) |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:537` | `$fallbackStatus` (mixed)<br>`$requestData` (array)<br>`$existingFeed` (Feed) |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:786` | `$fallbackStatus` (mixed)<br>`$allData` (mixed)<br>`$feed` (Feed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed/save_status', function ($status, $requestData, $existingFeed) {
    // Change $status here, using the other arguments if needed...
    return $status;
}, 10, 3);
```

**Related:** [`fluent_community/feed/filterable_statuses`](#fluent-community-feed-filterable-statuses) · [`fluent_community/feed/new_feed_{feed}`](/hooks/actions/feeds#fluent-community-feed-new-feed-feed)

<a id="fluent-community-feed-update-data"></a>

## `fluent_community/feed/update_data`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters a post's attributes for the last time before an edit is saved.

Do not confuse it with `fluent_community/feed/update_feed_data`, a different filter earlier in the same method. This one runs after content-type handling, the `meta.last_edited` stamp and any space move. It runs right before `fill()` and `save()`. So what it returns is what the row gets, and what the `$dirty` map of `fluent_community/feed/updated` reports. It has no `WP_Error` path, unlike the earlier filter. A returned `WP_Error` would be filled onto the model.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The attributes about to be written. |
| 2 | `$existingFeed` | `\FluentCommunity\App\Models\Feed` | The post as it is stored now. |

**Return:** `array`: the attribute map. It must be an array; there is no error rule here.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:662` | `$data` (mixed)<br>`$existingFeed` (Feed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed/update_data', function ($data, $existingFeed) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/feed/update_feed_data`](#fluent-community-feed-update-feed-data) · [`fluent_community/feed/updated`](/hooks/actions/feeds#fluent-community-feed-updated)

<a id="fluent-community-feed-update-feed-data"></a>

## `fluent_community/feed/update_feed_data`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters an edited post's attributes early in the update flow.

It is the update-side partner of `fluent_community/feed/new_feed_data`. The controller applies it before content-type handling and before a space move. Return a `WP_Error` to reject the edit. Later code in the method can still overwrite what you set here, mainly `content_type`, `space_id` and `meta.last_edited`. For the final say, use `fluent_community/feed/update_data`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The attributes for the edit, including `message`, `message_rendered` and `meta`. |
| 2 | `$requestData` | `array` | The full request payload. It holds `is_admin`. |

**Return:** `array`: the attribute map, or a `WP_Error` to reject the edit.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:575` | `$data` (mixed)<br>`$requestData` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed/update_feed_data', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/feed/update_data`](#fluent-community-feed-update-data) · [`fluent_community/feed/new_feed_data`](#fluent-community-feed-new-feed-data)

<a id="fluent-community-feed-update-feed-data-type-filterType"></a>

## `fluent_community/feed/update_feed_data_type_{filterType}`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters an edited post's attributes for each content type whose update rules apply.

The controller runs it for the post's stored type and for the requested type, once each when they differ. So a changed `content_type` cannot skip the stored type's rules. A request that leaves `content_type` out runs the stored type only. Pro listens on `..._document`. Types that are empty or `text` are skipped. A stored `document` type is also skipped, because documents are settled before this point. So a document post that loses its documents and becomes `text` runs no filter. A survey post edited into `text` still runs `..._survey`. It passes a third argument, unlike the create-side filter. Return a `WP_Error` to reject the edit. The Document Library uses that to refuse an edit with invalid documents.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The attributes for the edit. |
| 2 | `$requestData` | `array` | The full request payload. |
| 3 | `$existingFeed` | `\FluentCommunity\App\Models\Feed` | The post as it is stored now. |

**Return:** `array`: the attribute map, or a `WP_Error` to reject the edit.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:602` | `$data` (mixed)<br>`$requestData` (array)<br>`$existingFeed` (Feed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed/update_feed_data_type_{filterType}', function ($data, $requestData, $existingFeed) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 3);
```

**Related:** [`fluent_community/feed/new_feed_data_type_{formContentType}`](#fluent-community-feed-new-feed-data-type-formContentType) · [`fluent_community/feed/updating_content_type_old_{existingContentType}`](/hooks/actions/feeds#fluent-community-feed-updating-content-type-old-existingContentType)

<a id="fluent-community-feed-update-feed-data-type-document"></a>

## `fluent_community/feed/update_feed_data_type_document`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

::: info Resolved name
The source assembles this name at runtime from `fluent_community/feed/update_feed_data_type_{filterType}`. This
is the concrete name to hook; the pattern is documented under that placeholder.
:::

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:602` | `$data` (mixed)<br>`$requestData` (array)<br>`$existingFeed` (Feed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed/update_feed_data_type_document', function ($data, $requestData, $existingFeed) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 3);
```

<a id="fluent-community-feed-update-feed-response"></a>

## `fluent_community/feed/update_feed_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the response returned after a post is edited.

The controller always applies it at the end of the update endpoint. It also runs when the edit changed nothing and `fluent_community/feed/updated` did not fire. The `feed` value is the fully transformed post, the same shape that the listing endpoints return.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload: `feed` and `message`. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:749` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed/update_feed_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/feed/new_feed_response`](#fluent-community-feed-new-feed-response)

<a id="fluent-community-feed-uploaded-feed-medias"></a>

## `fluent_community/feed/uploaded_feed_medias`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the media models found for a post while its metadata is prepared.

`FeedsHelper::processFeedMetaData()` applies it as its last step, on create and on update. Earlier branches return before it and skip the filter: a Giphy preview, a video or HTML embed, and uploaded `media_images`. The controller then links each returned model to the post. It sets `feed_id`, `is_active` and `object_source` and saves the model. So every entry must be a `Media` model that can be saved. The core FluentPlayer integration uses the filter to add FluentPlayer video and audio rows.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$medias` | `array` | The `Media` models found for this post. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: a flat list of `Media` models.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/FeedsHelper.php:1456` | `$uplaodedDocs` (mixed)<br>`$requestData` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed/uploaded_feed_medias', function ($medias, $requestData) {
    // Change $medias here, using the other arguments if needed...
    return $medias;
}, 10, 2);
```

<a id="fluent-community-feeds-api-response"></a>

## `fluent_community/feeds_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the main feed listing response.

It covers the global feed, space feeds and profile feeds, because they use the same endpoint. The payload holds a `feeds` block with the paging keys and `execution_time`. It holds a `sticky` post, which is set only on page one of a space feed. A logged-in viewer also gets `last_fetched_timestamp` on page one when there is no search and no user filter. The `total` value is an estimate from the current page, not a real count.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload: `feeds`, `sticky`, `execution_time`, and sometimes `last_fetched_timestamp`. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:162` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feeds_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/feeds_query`](/hooks/actions/feeds#fluent-community-feeds-query) · [`fluent_community/feed_api_response`](#fluent-community-feed-api-response)

<a id="fluent-community-get-welcome-banner-settings"></a>

## `fluent_community/get_welcome_banner_settings`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the stored welcome-banner settings returned to the admin settings screen.

This is the shape for the editor. It holds both the `login` and `logout` banners with their raw `description`, enabled or not. The banner that readers see goes through `fluent_community/welcome_banner_for_logged_in` or `..._for_guests` instead. Those remove the raw description and return `null` for a disabled banner.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$settings` | `array` | The banner settings, keyed `login` and `logout`. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The settings array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/AdminController.php:652` | `Helper::getWelcomeBannerSettings()` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/get_welcome_banner_settings', function ($settings, $requestData) {
    // Change $settings here, using the other arguments if needed...
    return $settings;
}, 10, 2);
```

**Related:** [`fluent_community/update_welcome_banner_settings`](#fluent-community-update-welcome-banner-settings) · [`fluent_community/welcome_banner_api_response`](#fluent-community-welcome-banner-api-response)

<a id="fluent-community-has-global-post"></a>

## `fluent_community/has_global_post`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether members may post outside a space, on their own profile feed.

Core reverses the stored setting before the filter sees it: `disable_global_posts` set to `yes` arrives here as `false`. When the filter returns `false`, the server rejects a new post that has no space. It also rejects the special `__self__post__` space slug. The composer's "On my profile" option reads the stored `disable_global_posts` setting, not this filter. So a filter that returns `false` alone leaves the option visible, and the server then rejects the post.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$status` | `bool` | Whether profile posting is allowed. Comes from the `disable_global_posts` setting. |

**Return:** `bool`: `true` to allow posts with no space.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:1005` | `$status` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/has_global_post', function ($status) {
    // Change $status here...
    return $status;
}, 10, 1);
```

<a id="fluent-community-has-post-title"></a>

## `fluent_community/has_post_title`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether posts have a title, and whether the title is required.

The name sounds boolean, but the value is a string: `optional`, `required`, or an empty string when titles are off. Core changes the stored value `disabled` to an empty string before the filter runs. So return an empty string, not `disabled`, to turn titles off. Any truthy value turns on title handling in the sanitizer. Only the exact string `required` makes a missing title an error. In both cases, titles are cut to 192 characters.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$pref` | `string` | `optional`, `required`, or an empty string. |

**Return:** `string`: an empty string turns titles off, `required` makes them required, and any other truthy string acts as optional.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:719` | `$pref` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/has_post_title', function ($pref) {
    // Change $pref here...
    return $pref;
}, 10, 1);
```

<a id="fluent-community-last-activity-date-for-unread-feeds"></a>

## `fluent_community/last_activity_date_for_unread_feeds`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the fallback cut-off date used to count unread posts per space in the sidebar.

Unread counts normally start from the member's last visit to each space, stored on the membership row. This date applies only to spaces the member has not opened since that tracking began. The default is the viewer's `last_activity` minus five minutes, as a `Y-m-d H:i:s` string. The query compares it directly with `fcom_posts.created_at`. A `DateTime` or a timestamp does not work, because the value goes straight into the query. Members with no recorded activity never reach the filter. Posts older than `fluent_community/unread_badge_max_days` (14 days by default) never count. Counts above 10 show as `10+`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$lastActivityDate` | `string` | Datetime string; `last_activity` minus 300 seconds by default. |
| 2 | `$xprofile` | `\FluentCommunity\App\Models\XProfile` | The viewing member. |

**Return:** `string`: a `Y-m-d H:i:s` datetime.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:1574` | `$fallbackSince` (mixed)<br>`$xprofile` (XProfile) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/last_activity_date_for_unread_feeds', function ($lastActivityDate, $xprofile) {
    // Change $lastActivityDate here, using the other arguments if needed...
    return $lastActivityDate;
}, 10, 2);
```

<a id="fluent-community-max-media-per-post"></a>

## `fluent_community/max_media_per_post`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters how many images one post or comment may show.

There is one call site, `FeedsHelper::getMaxMediaPerPost()`. The default comes from the `max_media_per_post` customizer setting (4). Site admins and community moderators have no limit. For them the filter does not run, and `fluent_community/media_limit_exempt` controls that exemption. The same value goes to the composer in `portal_vars`, and the server uses it to cut extra items with `array_slice()`. Inline images in the text count toward the limit. A value of `0` hides the image upload button in the composer.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$maxMedia` | `int` | Maximum images per post; comes from the `max_media_per_post` customizer setting, default 4. |

**Return:** `int`: the limit. Core casts it with `(int)` and raises a negative value to 0.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/FeedsHelper.php:210` | `Utility::getCustomizationSetting('max_media_per_post')` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/max_media_per_post', function ($maxMedia) {
    // Change $maxMedia here...
    return $maxMedia;
}, 10, 1);
```

**Related:** [`fluent_community/portal_vars`](/hooks/filters/rendering#fluent-community-portal-vars)

<a id="fluent-community-max-post-length"></a>

## `fluent_community/max_post_length`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the maximum number of characters allowed in a post body.

The default is 15000. The server checks it in `FeedsHelper::sanitizeAndValidateData()`. A longer body throws a 422 error and the post is rejected. The check uses `mb_strlen()` on the Markdown source, so it counts characters. Markdown syntax, such as inline image links, counts toward the limit.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$maxLength` | `int` | The character limit for a post body, 15000 by default. |

**Return:** `int`: the maximum length. There is no matching limit in the client, so this is the only check.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/FeedsHelper.php:189` | `15000` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/max_post_length', function ($maxLength) {
    // Change $maxLength here...
    return $maxLength;
}, 10, 1);
```

**Related:** [`fluent_community/max_comment_char_length`](/hooks/filters/comments#fluent-community-max-comment-char-length)

<a id="fluent-community-pinned-posts-api-response"></a>

## `fluent_community/pinned_posts_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the pinned or trending posts shown next to the activity list.

The first argument is a flat list of at most five items, not a wrapped payload. Each item has `id`, `message` (a 100-character excerpt), `permalink`, `xprofile` and `created_at`. The same filter serves two queries. When `$isTrending` is true and there is no space, it returns the last seven days ordered by engagement. Otherwise it returns posts flagged with `priority = 1`. On the global activity feed, the space ID can be `null` and `$isTrending` can be `false`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$posts` | `array` | The formatted pinned posts, at most five. |
| 2 | `$spaceId` | `int` | The space being listed, or `null` for the global activity feed. |
| 3 | `$isTrending` | `bool` | Whether the trending query was used instead of the pinned query. |

**Return:** The list of formatted posts.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ActivityController.php:220` | `$formattedActivities` (mixed)<br>`$spaceId` (int)<br>`$isTrending` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/pinned_posts_api_response', function ($posts, $spaceId, $isTrending) {
    // Change $posts here, using the other arguments if needed...
    return $posts;
}, 10, 3);
```

**Related:** [`fluent_community/activities_api_response`](/hooks/filters/members#fluent-community-activities-api-response)

<a id="fluent-community-post-order-options"></a>

## `fluent_community/post_order_options`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the sort options offered for post listings.

The defaults are new activity, latest, oldest, popular, likes, alphabetical and unanswered. The keys have two jobs. They fill the portal dropdowns. They are also the list of allowed keys that `Feed::scopeCustomOrderBy()` and the sanitizer check. So removing a key stops that sort everywhere. Adding a key makes it selectable and accepted. The scope has no branch for the new key and passes it to `fluent_community/custom_order_by`, so build the ordering there. Pro adds `following` this way. `$context` is `feed` or `user`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$options` | `array` | Sort keys mapped to translated labels. |
| 2 | `$context` | `string` | `feed` for space and global listings, `user` for profile feeds. |

**Return:** `array`: a map of sort key to label, in display order.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:3074` | `$options` (mixed)<br>`$context` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/post_order_options', function ($options, $context) {
    // Change $options here, using the other arguments if needed...
    return $options;
}, 10, 2);
```

**Related:** [`fluent_community/custom_order_by`](/hooks/filters/miscellaneous#fluent-community-custom-order-by) · [`fluent_community/comment_order_options`](/hooks/filters/comments#fluent-community-comment-order-options)

<a id="fluent-community-rate-limit-posts-per-5-minutes"></a>

## `fluent_community/rate_limit/posts_per_5_minutes`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters how many posts a member may create in a rolling five-minute window.

The default is 5. The check is `count >= limit` over posts created in the last 300 seconds. So a member can create exactly the returned number of posts, and the next one is refused. Site admins are exempt before the filter runs. When the limit is reached, the callback throws; it does not return a structured error.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$limitPer5Minutes` | `int` | Posts allowed per rolling five minutes, 5 by default. |

**Return:** `int`: the limit.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/RateLimitHandler.php:33` | `5` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/rate_limit/posts_per_5_minutes', function ($limitPer5Minutes) {
    // Change $limitPer5Minutes here...
    return $limitPer5Minutes;
}, 10, 1);
```

**Related:** [`fluent_community/rate_limit/comments_per_minute`](/hooks/filters/comments#fluent-community-rate-limit-comments-per-minute) · [`fluent_community/check_rate_limit/create_post`](/hooks/actions/feeds#fluent-community-check-rate-limit-create-post)

<a id="fluent-community-scheduled-posts-api-response"></a>

## `fluent_community/scheduled_posts_api_response`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the GET /scheduled-posts response.

Each post in the paginated list has already been through `FeedsHelper::transformFeed()`. So it has the same shape as a post in a normal feed listing.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload with a paginated `feeds` key. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/SchedulePostsController.php:53` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/scheduled_posts_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/feed/rescheduled`](/hooks/actions/feeds#fluent-community-feed-rescheduled)

<a id="fluent-community-space-feed-will-notify-members"></a>

## `fluent_community/space_feed/will_notify_members`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Decides whether a new post in a space makes an in-app notification for the active members of that space.

By default only a post by a community moderator, or by an admin or moderator of the space, does. Return `false` and the @everyone announcement email of the post is cancelled too, because that email needs this notification. Members who asked for new-post emails still get their normal email.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$willNotify` | `bool` | The default decision. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The new post. |

**Return:** `true` to notify the members of the space, `false` to skip the notification.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:779` | `$willNotify` (mixed)<br>`$feed` (Feed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_feed/will_notify_members', function ($willNotify, $feed) {
    // Change $willNotify here, using the other arguments if needed...
    return $willNotify;
}, 10, 2);
```

**Related:** [`fluent_community/feed/scheduling_everyone_tag`](/hooks/actions/feeds#fluent-community-feed-scheduling-everyone-tag) · [`fluent_community/email_notify_users_everyone_tag`](/hooks/actions/emails#fluent-community-email-notify-users-everyone-tag)

<a id="fluent-community-update-welcome-banner-settings"></a>

## `fluent_community/update_welcome_banner_settings`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the welcome-banner settings before they are stored.

It runs after sanitizing. For each enabled banner, it also runs after the Markdown description is rendered into `description_rendered`. So if you change a `description` here, render its HTML copy yourself. The controller writes what you return to the `welcome_banner_settings` option and caches it for a week. It also sends it back in the response. The filter takes one argument; there is no request payload.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$settings` | `array` | The sanitized settings, keyed `login` and `logout`. |

**Return:** The settings array, written as it is to the option.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/AdminController.php:676` | `$settings` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/update_welcome_banner_settings', function ($settings) {
    // Change $settings here...
    return $settings;
}, 10, 1);
```

**Related:** [`fluent_community/get_welcome_banner_settings`](#fluent-community-get-welcome-banner-settings)

<a id="fluent-community-welcome-banner-api-response"></a>

## `fluent_community/welcome_banner_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the welcome-banner payload that the portal fetches at runtime.

The session chooses the banner, not the request. A logged-in visitor gets the `login` banner and a guest gets the `logout` banner. `welcome_banner` is `null` when that banner is disabled. The value has already been through `fluent_community/welcome_banner_for_logged_in` or `..._for_guests`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload with a `welcome_banner` key, which can be `null`. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:834` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/welcome_banner_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/welcome_banner_for_logged_in`](#fluent-community-welcome-banner-for-logged-in) · [`fluent_community/welcome_banner_for_guests`](#fluent-community-welcome-banner-for-guests)

<a id="fluent-community-welcome-banner-for-guests"></a>

## `fluent_community/welcome_banner_for_guests`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the welcome banner shown to logged-out visitors.

It runs only when the `logout` banner is enabled. A disabled banner returns `null` before the filter runs, so you cannot use it to add a banner where none is set up. The raw Markdown `description` is already removed; the rendered HTML is in `description_rendered`. When the banner does not use a custom URL, the save step has already set the button link to the portal auth URL.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$welcomeBanner` | `array` | The guest banner: `enabled`, `description_rendered`, `mediaType`, `bannerImage`, `bannerVideo`, `buttonLabel`, `buttonLink`. |

**Return:** The banner array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:2303` | `$welcomeBanner` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/welcome_banner_for_guests', function ($welcomeBanner) {
    // Change $welcomeBanner here...
    return $welcomeBanner;
}, 10, 1);
```

**Related:** [`fluent_community/welcome_banner_for_logged_in`](#fluent-community-welcome-banner-for-logged-in)

<a id="fluent-community-welcome-banner-for-logged-in"></a>

## `fluent_community/welcome_banner_for_logged_in`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the welcome banner shown to signed-in members.

It is the `login` partner of the guest filter, with the same limits. It does not run when the banner is disabled. The raw `description` is removed, and `description_rendered` holds the HTML. There is one banner for the whole site, with no version per space or per member. Add your own conditions if you need one.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$welcomeBanner` | `array` | The member banner: `enabled`, `description_rendered`, `mediaType`, `allowClose`, `bannerImage`, `bannerVideo`, `ctaButtons`. |

**Return:** The banner array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:2300` | `$welcomeBanner` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/welcome_banner_for_logged_in', function ($welcomeBanner) {
    // Change $welcomeBanner here...
    return $welcomeBanner;
}, 10, 1);
```

**Related:** [`fluent_community/welcome_banner_for_guests`](#fluent-community-welcome-banner-for-guests)

