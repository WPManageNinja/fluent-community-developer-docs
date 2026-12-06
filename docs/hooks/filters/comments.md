---
title: "Comments Filters"
description: "Comments filter hooks for FluentCommunity."
---

# Comments Filters

14 unique filter hooks currently map to this category, across 14 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/comment_api_response`](#fluent-community-comment-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:783` |
| [`fluent_community/comment_order_options`](#fluent-community-comment-order-options) | Core | 1 | `fluent-community/app/Services/Helper.php:3086` |
| [`fluent_community/comment/comment_data`](#fluent-community-comment-comment-data) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:130` |
| [`fluent_community/comment/new_comment_response`](#fluent-community-comment-new-comment-response) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:206` |
| [`fluent_community/comment/patch_comment_response`](#fluent-community-comment-patch-comment-response) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:389` |
| [`fluent_community/comment/update_comment_data`](#fluent-community-comment-update-comment-data) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:271` |
| [`fluent_community/comments_api_response`](#fluent-community-comments-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:78` |
| [`fluent_community/comments_query_response`](#fluent-community-comments-query-response) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:59` |
| [`fluent_community/disable_duplicate_comment_check`](#fluent-community-disable-duplicate-comment-check) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:133` |
| [`fluent_community/disable_self_comment_react`](#fluent-community-disable-self-comment-react) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:657` |
| [`fluent_community/max_comment_char_length`](#fluent-community-max-comment-char-length) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:516` |
| [`fluent_community/opt_in_comment_types`](#fluent-community-opt-in-comment-types) | Core | 1 | `fluent-community/app/Services/FeedsHelper.php:90` |
| [`fluent_community/profile_comments_api_response`](#fluent-community-profile-comments-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/ProfileController.php:814` |
| [`fluent_community/rate_limit/comments_per_minute`](#fluent-community-rate-limit-comments-per-minute) | Core | 1 | `fluent-community/app/Hooks/Handlers/RateLimitHandler.php:51` |

<a id="fluent-community-comment-api-response"></a>

## `fluent_community/comment_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the single-comment response.

The portal calls this endpoint when it links straight to a comment and when it opens a comment for editing. With `context=edit`, the controller changes the payload first. It removes `meta` and moves any attached images to a `media_images` property. If the comment has a preview not from the uploader, the controller puts it back under `meta.media_preview`. The controller checks access against the parent post before the filter runs.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload with a `comment` key. |
| 2 | `$requestData` | `array` | The full request parameters, including `context`. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:783` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/comment_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/comments_api_response`](#fluent-community-comments-api-response)

<a id="fluent-community-comment-order-options"></a>

## `fluent_community/comment_order_options`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the comment sort options that a space admin can choose as the space default.

The defaults are `oldest` (labelled "Earliest"), `latest`, `popular` and `most_replied`. The list reaches the portal as `comment_order_by_options`, and only the space settings form uses it. The sort dropdown that readers see is fixed in the Vue components, and the client does the sorting. So a key you add here becomes a valid space default, but no code knows how to apply it. Removing keys is safe. `$context` is `comment` at the only current call site.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$options` | `array` | Sort keys mapped to translated labels. |
| 2 | `$context` | `string` | The list being sorted; `comment` today. |

**Return:** `array`: a map of sort key to label, in display order.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:3086` | `$options` (mixed)<br>`$context` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/comment_order_options', function ($options, $context) {
    // Change $options here, using the other arguments if needed...
    return $options;
}, 10, 2);
```

**Related:** [`fluent_community/portal_vars`](/hooks/filters/rendering#fluent-community-portal-vars)

<a id="fluent-community-comment-comment-data"></a>

## `fluent_community/comment/comment_data`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the attributes that a new comment is created from.

It is the filter that runs before a comment is saved. It runs right after the read-only `fluent_community/before_comment_create` action. Set `status` to a value other than `published` to send the comment to the held-comment branch. Pro's moderation holds comments this way. There is no `WP_Error` rule, unlike the post filters. The controller passes what you return straight to `Comment::create()`, so throw if you need to stop.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$commentData` | `array` | The attributes to create the comment with: `post_id`, `message`, `message_rendered`, `parent_id`, `is_admin`, `meta`, `status`. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post being commented on. |

**Return:** `array`: the attribute map. Core does not validate it, so unknown keys reach the model.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:130` | `$commentData` (mixed)<br>`$feed` (Feed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/comment/comment_data', function ($commentData, $feed) {
    // Change $commentData here, using the other arguments if needed...
    return $commentData;
}, 10, 2);
```

**Related:** [`fluent_community/comment/update_comment_data`](#fluent-community-comment-update-comment-data) · [`fluent_community/before_comment_create`](/hooks/actions/comments#fluent-community-before-comment-create)

<a id="fluent-community-comment-new-comment-response"></a>

## `fluent_community/comment/new_comment_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the response returned when a new comment is not published.

The controller applies it only on the held-for-moderation branch. The success path returns its payload with no filter. So this is not a general response filter for new comments. It exists so Pro can tell the author why the comment is pending. The `comment` value is the raw model with its relations loaded.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | Response payload: `comment` and `message`. |
| 2 | `$comment` | `\FluentCommunity\App\Models\Comment` | The stored comment, with its status that is not published. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:206` | `$response` (mixed)<br>`$comment` (Comment) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/comment/new_comment_response', function ($response, $comment) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 2);
```

**Related:** [`fluent_community/comment/new_comment_{comment}`](/hooks/actions/comments#fluent-community-comment-new-comment-comment) · [`fluent_community/comment/patch_comment_response`](#fluent-community-comment-patch-comment-response)

<a id="fluent-community-comment-patch-comment-response"></a>

## `fluent_community/comment/patch_comment_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the response of the comment patch endpoint.

The patch endpoint handles only the pin toggle, and only moderators and admins may call it. The controller applies the filter whether or not anything changed. It passes four arguments. The request data is last, not second as in most response filters.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | Response payload: `comment` and `message`. |
| 2 | `$comment` | `\FluentCommunity\App\Models\Comment` | The comment after the patch. |
| 3 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post the comment belongs to. |
| 4 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:389` | `array (2 keys: comment, message)` (array)<br>`$comment` (Comment)<br>`$feed` (Feed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/comment/patch_comment_response', function ($response, $comment, $feed, $requestData) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 4);
```

**Related:** [`fluent_community/comment/updated`](/hooks/actions/comments#fluent-community-comment-updated)

<a id="fluent-community-comment-update-comment-data"></a>

## `fluent_community/comment/update_comment_data`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the attributes that an edited comment is about to be saved with.

It is the update-side partner of `fluent_community/comment/comment_data`, with two more arguments. The controller fills what you return onto the model, and the changed-attributes check uses the result. If the returned attributes match the stored comment, nothing is saved. Then neither `fluent_community/comment_updated` nor its post-type version fires. Pro uses this filter to flag an edited comment again.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$commentData` | `array` | The attributes for the edit. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post the comment belongs to. |
| 3 | `$requestData` | `array` | The full request payload. It holds `is_admin`. |
| 4 | `$comment` | `\FluentCommunity\App\Models\Comment` | The comment as it is stored now. |

**Return:** `array`: the attribute map.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:271` | `$commentData` (mixed)<br>`$feed` (Feed)<br>`$requestData` (array)<br>`$comment` (Comment) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/comment/update_comment_data', function ($commentData, $feed, $requestData, $comment) {
    // Change $commentData here, using the other arguments if needed...
    return $commentData;
}, 10, 4);
```

**Related:** [`fluent_community/comment/comment_data`](#fluent-community-comment-comment-data)

<a id="fluent-community-comments-api-response"></a>

## `fluent_community/comments_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the comment listing response for one post.

The endpoint returns every comment on the post at once. There is no paging, and the client does the sorting, so the payload can be large on a busy thread. Replies sit in the same flat list and have a `parent_id`. The endpoint returns an empty list early, without this filter, in two cases. One is a locked course lesson. The other is when `fluent_community/can_view_comments_{type}` hides the comments.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload with a `comments` collection. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:78` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/comments_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/comments_query_response`](#fluent-community-comments-query-response) · [`fluent_community/can_view_comments_{feed}`](/hooks/filters/permissions#fluent-community-can-view-comments-feed)

<a id="fluent-community-comments-query-response"></a>

## `fluent_community/comments_query_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters a post's comment collection before the viewer's likes are marked on it.

It receives a collection of `Comment` models, not an array and not a response payload. Return a collection, or the `each()` call that follows fails. It runs after moderation-status scoping and after comments from inactive profiles are removed. So it is the right place to drop or reorder comments. Use `fluent_community/comments_api_response` to change the response shape.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$comments` | `\FluentCommunity\Framework\Database\Orm\Collection` | The post's comments, with `xprofile` loaded. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The comment collection.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:59` | `$comments` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/comments_query_response', function ($comments, $requestData) {
    // Change $comments here, using the other arguments if needed...
    return $comments;
}, 10, 2);
```

**Related:** [`fluent_community/comments_api_response`](#fluent-community-comments-api-response)

<a id="fluent-community-disable-duplicate-comment-check"></a>

## `fluent_community/disable_duplicate_comment_check`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether the duplicate-comment check is skipped for this submission.

By default, the controller rejects a comment with "No duplicate comment please!" when its body matches an earlier comment by the same user on the same post. The check runs only when the comment has text, so image-only replies always skip it. Return `true` to skip it. This helps with short replies such as "thanks" in busy spaces.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$skipCheck` | `bool` | Whether to skip the duplicate check. `false` by default. |
| 2 | `$userId` | `int` | The commenting user's ID. |
| 3 | `$feedId` | `int` | The post being commented on. |

**Return:** `bool`: `true` to allow the duplicate.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:133` | `false` (bool)<br>`get_current_user_id()` (int)<br>`$feed->id` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/disable_duplicate_comment_check', function ($skipCheck, $userId, $feedId) {
    // Change $skipCheck here, using the other arguments if needed...
    return $skipCheck;
}, 10, 3);
```

**Related:** [`fluent_community/rate_limit/comments_per_minute`](#fluent-community-rate-limit-comments-per-minute)

<a id="fluent-community-disable-self-comment-react"></a>

## `fluent_community/disable_self_comment_react`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether users are blocked from liking their own comments.

The name suggests the block is on by default, but it is not. The default is `false`, so users may like their own comments. Return `true` to block it; the API then returns an error. It applies to comment likes only. Likes on the user's own posts use `fluent_community/disable_self_post_react`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$disabled` | `bool` | Whether to reject the like. `false` by default, so users may like their own comments. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post the comment belongs to, so the rule can depend on the space. |

**Return:** `bool`: `true` to reject a like on the user's own comment.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:657` | `false` (bool)<br>`$feed` (Feed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/disable_self_comment_react', function ($disabled, $feed) {
    // Change $disabled here, using the other arguments if needed...
    return $disabled;
}, 10, 2);
```

<a id="fluent-community-max-comment-char-length"></a>

## `fluent_community/max_comment_char_length`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the maximum number of characters allowed in a comment or reply.

The default is 10000. Like the post limit, core measures it with `mb_strlen()` on the Markdown source, so it counts characters. A longer comment throws a 422 error before it is stored. It applies to new comments and to edits, because both use the same validation routine.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$maxLength` | `int` | The character limit for a comment body, 10000 by default. |

**Return:** `int`: the maximum length.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:516` | `10000` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/max_comment_char_length', function ($maxLength) {
    // Change $maxLength here...
    return $maxLength;
}, 10, 1);
```

**Related:** [`fluent_community/max_post_length`](/hooks/filters/feeds#fluent-community-max-post-length)

<a id="fluent-community-opt-in-comment-types"></a>

## `fluent_community/opt_in_comment_types`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/FeedsHelper.php:90` | `[ 'course_lesson' => 'yes', 'space_page' => 'no', ]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/opt_in_comment_types', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

<a id="fluent-community-profile-comments-api-response"></a>

## `fluent_community/profile_comments_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the comment listing shown on a member profile.

The list holds the member's published comments, newest first, with paging. Posts in deleted spaces are left out. For other viewers, the list holds only comments on `text` posts that the viewer may read and whose author is active. The profile owner and community moderators see comments on all post types, lessons included. The payload holds the paginator and the profile. The parent posts are already transformed by `FeedsHelper::transformFeedsCollection()`, in place on each comment's `post` relation.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload: `comments` paginator and `xprofile`. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ProfileController.php:814` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/profile_comments_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/comments_api_response`](#fluent-community-comments-api-response)

<a id="fluent-community-rate-limit-comments-per-minute"></a>

## `fluent_community/rate_limit/comments_per_minute`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters how many comments a member may post in a rolling one-minute window.

The default is 5. The check is `count >= limit` over comments created in the last 60 seconds. So the default lets five comments through and refuses the sixth. Site admins are exempt before the filter runs. When the limit is reached, the callback throws; it does not return a structured error.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$limitPerMinute` | `int` | Comments allowed per rolling minute, 5 by default. |

**Return:** `int`: the limit. A very large value turns comment rate limiting off in practice.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/RateLimitHandler.php:51` | `5` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/rate_limit/comments_per_minute', function ($limitPerMinute) {
    // Change $limitPerMinute here...
    return $limitPerMinute;
}, 10, 1);
```

**Related:** [`fluent_community/disable_duplicate_comment_check`](#fluent-community-disable-duplicate-comment-check)

