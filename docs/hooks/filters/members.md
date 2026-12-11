---
title: "Members Filters"
description: "Members filter hooks for FluentCommunity."
---

# Members Filters

41 unique filter hooks currently map to this category, across 48 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/activities_api_response`](#fluent-community-activities-api-response) | Core | 2 | `fluent-community/app/Http/Controllers/ActivityController.php:154` |
| [`fluent_community/activity/after_contents`](#fluent-community-activity-after-contents) | Core | 1 | `fluent-community/app/Http/Controllers/ActivityController.php:127` |
| [`fluent_community/activity/after_contents_space`](#fluent-community-activity-after-contents-space) | Core | 1 | `fluent-community/app/Http/Controllers/ActivityController.php:121` |
| [`fluent_community/activity/after_contents_user`](#fluent-community-activity-after-contents-user) | Core | 1 | `fluent-community/app/Http/Controllers/ActivityController.php:124` |
| [`fluent_community/activity/before_contents`](#fluent-community-activity-before-contents) | Core | 1 | `fluent-community/app/Http/Controllers/ActivityController.php:128` |
| [`fluent_community/activity/before_contents_space`](#fluent-community-activity-before-contents-space) | Core | 1 | `fluent-community/app/Http/Controllers/ActivityController.php:122` |
| [`fluent_community/activity/before_contents_user`](#fluent-community-activity-before-contents-user) | Core | 1 | `fluent-community/app/Http/Controllers/ActivityController.php:125` |
| [`fluent_community/bulk_members/{filterTag}`](#fluent-community-bulk-members-filterTag) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:170` |
| [`fluent_community/bulk_members/add_members_response`](#fluent-community-bulk-members-add-members-response) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:73` |
| [`fluent_community/bulk_members/add_students_response`](#fluent-community-bulk-members-add-students-response) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:31` |
| [`fluent_community/bulk_members/crm_tag_members_resolve_response`](#fluent-community-bulk-members-crm-tag-members-resolve-response) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:170` |
| [`fluent_community/bulk_members/crm_tag_students_resolve_response`](#fluent-community-bulk-members-crm-tag-students-resolve-response) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:170` |
| [`fluent_community/bulk_members/import_members_response`](#fluent-community-bulk-members-import-members-response) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:117` |
| [`fluent_community/bulk_members/import_students_response`](#fluent-community-bulk-members-import-students-response) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:103` |
| [`fluent_community/created_user_role`](#fluent-community-created-user-role) | Core | 1 | `fluent-community/app/Services/ProfileHelper.php:360` |
| [`fluent_community/custom_profile_field_types`](#fluent-community-custom-profile-field-types) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/ProfileFieldsService.php:61` |
| [`fluent_community/default_avatar`](#fluent-community-default-avatar) | Core | 4 | `fluent-community/app/Models/User.php:114` |
| [`fluent_community/default_members_per_page`](#fluent-community-default-members-per-page) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:543` |
| [`fluent_community/default_profile_tab_route`](#fluent-community-default-profile-tab-route) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:791` |
| [`fluent_community/leaderboard_api_response`](#fluent-community-leaderboard-api-response) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/LeaderBoard/Http/Controllers/LeaderBoardController.php:109` |
| [`fluent_community/max_profile_description_length`](#fluent-community-max-profile-description-length) | Core | 1 | `fluent-community/app/Http/Controllers/ProfileController.php:429` |
| [`fluent_community/max_profile_headline_length`](#fluent-community-max-profile-headline-length) | Core | 1 | `fluent-community/app/Http/Controllers/ProfileController.php:440` |
| [`fluent_community/member_name_error`](#fluent-community-member-name-error) | Core | 1 | `fluent-community/app/Services/ProfileHelper.php:236` |
| [`fluent_community/members_api_response`](#fluent-community-members-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/MembersController.php:155` |
| [`fluent_community/mention_members_api_response`](#fluent-community-mention-members-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/MembersController.php:102` |
| [`fluent_community/menu_groups_for_user`](#fluent-community-menu-groups-for-user) | Core | 1 | `fluent-community/app/Services/Helper.php:1547` |
| [`fluent_community/profile_all_memberships_api_response`](#fluent-community-profile-all-memberships-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/ProfileController.php:655` |
| [`fluent_community/profile_link_providers_api_response`](#fluent-community-profile-link-providers-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/AdminController.php:835` |
| [`fluent_community/profile_spaces_api_response`](#fluent-community-profile-spaces-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/ProfileController.php:705` |
| [`fluent_community/profile_view_data`](#fluent-community-profile-view-data) | Core | 1 | `fluent-community/app/Http/Controllers/ProfileController.php:171` |
| [`fluent_community/public_display_name`](#fluent-community-public-display-name) | Core | 1 | `fluent-community/app/Models/User.php:329` |
| [`fluent_community/reserved_usernames`](#fluent-community-reserved-usernames) | Core | 1 | `fluent-community/app/Services/ProfileHelper.php:219` |
| [`fluent_community/social_link_providers`](#fluent-community-social-link-providers) | Core | 1 | `fluent-community/app/Services/ProfileHelper.php:76` |
| [`fluent_community/space_members_api_response`](#fluent-community-space-members-api-response) | Core | 2 | `fluent-community/app/Http/Controllers/SpaceController.php:457` |
| [`fluent_community/space_non_members_api_response`](#fluent-community-space-non-members-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/SpaceController.php:828` |
| [`fluent_community/space_page/manager_row`](#fluent-community-space-page-manager-row) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SpacePages/Services/SpacePageHelper.php:236` |
| [`fluent_community/track_activity_throttle_seconds`](#fluent-community-track-activity-throttle-seconds) | Core | 1 | `fluent-community/app/Hooks/Handlers/ActivityMonitorHandler.php:119` |
| [`fluent_community/unread_badge_max_days`](#fluent-community-unread-badge-max-days) | Core | 1 | `fluent-community/app/Services/Helper.php:1598` |
| [`fluent_community/update_profile_data`](#fluent-community-update-profile-data) | Core | 1 | `fluent-community/app/Http/Controllers/ProfileController.php:308` |
| [`fluent_community/xprofile_public_fields`](#fluent-community-xprofile-public-fields) | Core | 1 | `fluent-community/app/Services/ProfileHelper.php:50` |
| [`fluent_community/xprofile/badge`](#fluent-community-xprofile-badge) | Core | 1 | `fluent-community/app/Models/XProfile.php:241` |

<a id="fluent-community-activities-api-response"></a>

## `fluent_community/activities_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Filters the response of the recent-activity listing.

The method applies this filter in two places, with slightly different payloads. The global and profile listing returns early; it adds `pinned_posts` only when no member is selected. The space listing adds `pinned_posts` when the request sends `with_pins`, and `pending_count` when it sends `with_pending_count`. Both payloads always carry `activities`, `after_contents` and `before_contents`. The query keeps only the newest row per post and action, so the list is shorter than the raw activity table.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$returnData` | `array` | The response payload: `activities`, `after_contents`, `before_contents`, and sometimes `pinned_posts` and `pending_count`. |
| 2 | `$requestData` | `array` | All request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ActivityController.php:154` | `$returnData` (mixed)<br>`$request->all()` (array) |
| Core | `fluent-community/app/Http/Controllers/ActivityController.php:176` | `$returnData` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/activities_api_response', function ($returnData, $requestData) {
    // Change $returnData here, using the other arguments if needed...
    return $returnData;
}, 10, 2);
```

**Related:** [`fluent_community/pinned_posts_api_response`](/hooks/filters/feeds#fluent-community-pinned-posts-api-response) · [`fluent_community/activity/after_contents`](#fluent-community-activity-after-contents)

<a id="fluent-community-activity-after-contents"></a>

## `fluent_community/activity/after_contents`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the HTML shown below the activity list on the global activity feed.

This is one of three variants, and only one runs per request. This one runs only when the request has neither a space nor a member in scope; `..._space` and `..._user` run otherwise. The default is an empty string. The portal receives the value as `after_contents` and renders it with `v-html`, so the callback must return HTML, not print it. Escape the HTML yourself.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$afterContent` | `string` | HTML to show below the activity list. Empty by default. |
| 2 | `$context` | `array` | The request `context` array. On this variant it has no `space_id` and no `user_id`. |

**Return:** `string`: HTML. FluentCommunity does not sanitise it for you.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ActivityController.php:127` | `''` (string)<br>`$context` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/activity/after_contents', function ($afterContent, $context) {
    // Change $afterContent here, using the other arguments if needed...
    return $afterContent;
}, 10, 2);
```

**Related:** [`fluent_community/activity/before_contents`](#fluent-community-activity-before-contents) · [`fluent_community/activity/after_contents_space`](#fluent-community-activity-after-contents-space)

<a id="fluent-community-activity-after-contents-space"></a>

## `fluent_community/activity/after_contents_space`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the HTML shown below the activity list on a space page.

This variant replaces `fluent_community/activity/after_contents` when the request context has a `space_id`. The controller checks the space first, so this variant also wins when the request has both a space and a member. The second argument is the space ID, already cast to an integer.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$afterContent` | `string` | HTML to show below the activity list. Empty by default. |
| 2 | `$spaceId` | `int` | The space in scope. |
| 3 | `$context` | `array` | The request `context` array. |

**Return:** `string`: HTML. FluentCommunity does not sanitise it for you.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ActivityController.php:121` | `''` (string)<br>`$spaceId` (int)<br>`$context` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/activity/after_contents_space', function ($afterContent, $spaceId, $context) {
    // Change $afterContent here, using the other arguments if needed...
    return $afterContent;
}, 10, 3);
```

**Related:** [`fluent_community/activity/before_contents_space`](#fluent-community-activity-before-contents-space) · [`fluent_community/activity/after_contents`](#fluent-community-activity-after-contents)

<a id="fluent-community-activity-after-contents-user"></a>

## `fluent_community/activity/after_contents_user`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the HTML shown below the activity list on a member profile.

This variant runs only when the request context has a `user_id` and no `space_id`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$afterContent` | `string` | HTML to show below the activity list. Empty by default. |
| 2 | `$userId` | `int` | The member in scope. |
| 3 | `$context` | `array` | The request `context` array. |

**Return:** `string`: HTML. FluentCommunity does not sanitise it for you.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ActivityController.php:124` | `''` (string)<br>`$userId` (int)<br>`$context` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/activity/after_contents_user', function ($afterContent, $userId, $context) {
    // Change $afterContent here, using the other arguments if needed...
    return $afterContent;
}, 10, 3);
```

**Related:** [`fluent_community/activity/before_contents_user`](#fluent-community-activity-before-contents-user)

<a id="fluent-community-activity-before-contents"></a>

## `fluent_community/activity/before_contents`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the HTML shown above the activity list on the global activity feed.

This is the pair of `fluent_community/activity/after_contents`. The controller resolves it in the same `else` branch and returns it to the portal as `before_contents`. Both filters run on every activity request, so keep the callback cheap.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$beforeContent` | `string` | HTML to show above the activity list. Empty by default. |
| 2 | `$context` | `array` | The request `context` array. |

**Return:** `string`: HTML. FluentCommunity does not sanitise it for you.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ActivityController.php:128` | `''` (string)<br>`$context` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/activity/before_contents', function ($beforeContent, $context) {
    // Change $beforeContent here, using the other arguments if needed...
    return $beforeContent;
}, 10, 2);
```

**Related:** [`fluent_community/activity/after_contents`](#fluent-community-activity-after-contents)

<a id="fluent-community-activity-before-contents-space"></a>

## `fluent_community/activity/before_contents_space`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the HTML shown above the activity list on a space page.

This is the space variant of `fluent_community/activity/before_contents`. It wins over the global and member variants whenever the request context has a `space_id`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$beforeContent` | `string` | HTML to show above the activity list. Empty by default. |
| 2 | `$spaceId` | `int` | The space in scope. |
| 3 | `$context` | `array` | The request `context` array. |

**Return:** `string`: HTML. FluentCommunity does not sanitise it for you.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ActivityController.php:122` | `''` (string)<br>`$spaceId` (int)<br>`$context` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/activity/before_contents_space', function ($beforeContent, $spaceId, $context) {
    // Change $beforeContent here, using the other arguments if needed...
    return $beforeContent;
}, 10, 3);
```

**Related:** [`fluent_community/activity/after_contents_space`](#fluent-community-activity-after-contents-space)

<a id="fluent-community-activity-before-contents-user"></a>

## `fluent_community/activity/before_contents_user`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the HTML shown above the activity list on a member profile.

This is the member variant of `fluent_community/activity/before_contents`. It runs only when the request context has a `user_id` and no `space_id`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$beforeContent` | `string` | HTML to show above the activity list. Empty by default. |
| 2 | `$userId` | `int` | The member in scope. |
| 3 | `$context` | `array` | The request `context` array. |

**Return:** `string`: HTML. FluentCommunity does not sanitise it for you.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ActivityController.php:125` | `''` (string)<br>`$userId` (int)<br>`$context` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/activity/before_contents_user', function ($beforeContent, $userId, $context) {
    // Change $beforeContent here, using the other arguments if needed...
    return $beforeContent;
}, 10, 3);
```

**Related:** [`fluent_community/activity/after_contents_user`](#fluent-community-activity-after-contents-user)

<a id="fluent-community-bulk-members-filterTag"></a>

## `fluent_community/bulk_members/{filterTag}`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** The runtime name behind the two FluentCRM tag-resolution response filters.

The caller passes in the suffix, so a search for a literal hook name finds nothing here. The suffix has exactly two live values, both from `BulkMembersController::runCrmTagResolve()`. Spaces use `fluent_community/bulk_members/crm_tag_members_resolve_response`. Courses use `fluent_community/bulk_members/crm_tag_students_resolve_response`. Hook those names, not this one. The hook is in Pro only, and FluentCRM must be active.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | The resolved `user_ids`, the `failed`, `processed` and `total` counters, `next_offset`, `has_more` and `creation_denied`. |
| 2 | `$requestData` | `array` | All request parameters. |
| 3 | `$contextId` | `mixed` | The space slug or the course ID, depending on which endpoint ran. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:170` | `$response` (mixed)<br>`$request->all()` (array)<br>`$contextId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/bulk_members/{filterTag}', function ($response, $requestData, $contextId) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 3);
```

**Related:** [`fluent_community/bulk_members/crm_tag_members_resolve_response`](#fluent-community-bulk-members-crm-tag-members-resolve-response) · [`fluent_community/bulk_members/crm_tag_students_resolve_response`](#fluent-community-bulk-members-crm-tag-students-resolve-response)

<a id="fluent-community-bulk-members-add-members-response"></a>

## `fluent_community/bulk_members/add_members_response`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Filters the response of the endpoint that adds members to a space in bulk.

The endpoint applies this filter on both of its branches. One branch adds an explicit `user_ids` batch (at most 500 IDs per request). The other copies members from another course or space, and its payload also has `next_offset`. A callback sees the same counters on either branch.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | Counters: `added`, `skipped`, `failed`, `processed`, `total`, `has_more` and `message`. |
| 2 | `$requestData` | `array` | All request parameters. |
| 3 | `$spaceSlug` | `string` | The slug of the target space. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:73` | `$result` (mixed)<br>`$request->all()` (array)<br>`$spaceSlug` (mixed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:90` | `$response` (mixed)<br>`$request->all()` (array)<br>`$spaceSlug` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/bulk_members/add_members_response', function ($response, $requestData, $spaceSlug) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 3);
```

**Related:** [`fluent_community/bulk_members/import_members_response`](#fluent-community-bulk-members-import-members-response)

<a id="fluent-community-bulk-members-add-students-response"></a>

## `fluent_community/bulk_members/add_students_response`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Filters the response of the endpoint that enrolls students in a course in bulk.

The endpoint applies this filter on both of its branches. One branch enrolls an explicit `user_ids` batch (at most 500 IDs per request). The other copies members from another course or space, and its payload also has `next_offset`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | Counters: `added`, `skipped`, `failed`, `processed`, `total`, `has_more` and `message`. |
| 2 | `$requestData` | `array` | All request parameters. |
| 3 | `$courseId` | `int` | The target course ID. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:31` | `$result` (mixed)<br>`$request->all()` (array)<br>`$courseId` (int) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:48` | `$response` (mixed)<br>`$request->all()` (array)<br>`$courseId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/bulk_members/add_students_response', function ($response, $requestData, $courseId) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 3);
```

**Related:** [`fluent_community/bulk_members/import_students_response`](#fluent-community-bulk-members-import-students-response)

<a id="fluent-community-bulk-members-crm-tag-members-resolve-response"></a>

## `fluent_community/bulk_members/crm_tag_members_resolve_response`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the response of resolving a FluentCRM tag into space members.

::: info Resolved name
The source assembles this name at runtime from `fluent_community/bulk_members/{filterTag}`. This
is the concrete name to hook; the pattern is documented under that placeholder.
:::

The code builds this hook name at runtime from a prefix and a suffix. A search for the literal string does not find it; the call site is the shared `runCrmTagResolve()` helper. FluentCRM must be active. The payload is one page of resolved user IDs plus counters. The caller pages through the tag with `offset` and `per_page` (50 to 500, 200 by default). With `create_missing`, the helper creates a WordPress user for each contact that has none. It does this only when the caller can create users; otherwise `creation_denied` is `true`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | The resolved `user_ids`, the `failed`, `processed` and `total` counters, `next_offset`, `has_more` and `creation_denied`. |
| 2 | `$requestData` | `array` | All request parameters. |
| 3 | `$spaceSlug` | `string` | The slug of the space the tag is resolved for. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:170` | `$response` (mixed)<br>`$request->all()` (array)<br>`$contextId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/bulk_members/crm_tag_members_resolve_response', function ($response, $requestData, $spaceSlug) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 3);
```

**Related:** [`fluent_community/bulk_members/crm_tag_students_resolve_response`](#fluent-community-bulk-members-crm-tag-students-resolve-response)

<a id="fluent-community-bulk-members-crm-tag-students-resolve-response"></a>

## `fluent_community/bulk_members/crm_tag_students_resolve_response`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the response of resolving a FluentCRM tag into course students.

::: info Resolved name
The source assembles this name at runtime from `fluent_community/bulk_members/{filterTag}`. This
is the concrete name to hook; the pattern is documented under that placeholder.
:::

This is the course version of the member filter. It comes from the same runtime hook name in `runCrmTagResolve()`. FluentCRM must be active.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | The resolved `user_ids`, the `failed`, `processed` and `total` counters, `next_offset`, `has_more` and `creation_denied`. |
| 2 | `$requestData` | `array` | All request parameters. |
| 3 | `$courseId` | `int` | The course the tag is resolved for. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:170` | `$response` (mixed)<br>`$request->all()` (array)<br>`$contextId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/bulk_members/crm_tag_students_resolve_response', function ($response, $requestData, $courseId) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 3);
```

**Related:** [`fluent_community/bulk_members/crm_tag_members_resolve_response`](#fluent-community-bulk-members-crm-tag-members-resolve-response)

<a id="fluent-community-bulk-members-import-members-response"></a>

## `fluent_community/bulk_members/import_members_response`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the response of the endpoint that imports a CSV or list of members into a space.

This is the import path. It can create WordPress users that do not exist yet; the add path never does. The importer creates users only when the request sends `create_missing` and the caller can create users. Each request handles at most 500 rows and stops early when it reaches the time limit. The counters cover the rows of this request. `has_more` is `true` when the importer stopped before the last row.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | Counters: `added`, `skipped`, `failed`, `processed`, `total`, `has_more` and `message`. |
| 2 | `$requestData` | `array` | All request parameters. |
| 3 | `$spaceSlug` | `string` | The slug of the target space. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:117` | `$result` (mixed)<br>`$request->all()` (array)<br>`$spaceSlug` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/bulk_members/import_members_response', function ($response, $requestData, $spaceSlug) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 3);
```

**Related:** [`fluent_community/bulk_members/add_members_response`](#fluent-community-bulk-members-add-members-response)

<a id="fluent-community-bulk-members-import-students-response"></a>

## `fluent_community/bulk_members/import_students_response`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the response of the endpoint that imports a CSV or list of students into a course.

This is the course version of the member import. It can create WordPress users that do not exist yet, under the same rules. It splits the work in the same way: at most 500 rows per request, with a time limit.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | Counters: `added`, `skipped`, `failed`, `processed`, `total`, `has_more` and `message`. |
| 2 | `$requestData` | `array` | All request parameters. |
| 3 | `$courseId` | `int` | The target course ID. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/BulkMembersController.php:103` | `$result` (mixed)<br>`$request->all()` (array)<br>`$courseId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/bulk_members/import_students_response', function ($response, $requestData, $courseId) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 3);
```

**Related:** [`fluent_community/bulk_members/add_students_response`](#fluent-community-bulk-members-add-students-response)

<a id="fluent-community-created-user-role"></a>

## `fluent_community/created_user_role`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the WordPress role of accounts that FluentCommunity creates for existing contacts.

The filter covers less than its name suggests. Only `ProfileHelper::createWpUser()` reads it. That method serves the FluentForms integration and these Pro features: bulk member and student imports, FluentCRM tag resolution and manual certificates. Portal signup goes through `Modules/Auth/AuthHelper` and does not reach this filter. So this filter does not change the role of members who register themselves. The method passes the value straight to `wp_insert_user()` and does not check it against registered roles.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$role` | `string` | The role slug. `subscriber` by default. |
| 2 | `$userData` | `array` | The account data the caller supplied: `email`, `full_name`, `password`, `username`. |

**Return:** `string`: a role slug. An unregistered slug leaves the user with no capabilities.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/ProfileHelper.php:360` | `'subscriber'` (string)<br>`$userData` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/created_user_role', function ($role, $userData) {
    // Change $role here, using the other arguments if needed...
    return $role;
}, 10, 2);
```

<a id="fluent-community-custom-profile-field-types"></a>

## `fluent_community/custom_profile_field_types`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the field types available for custom profile fields.

The map of type slug to label feeds the admin field-type picker. When an admin saves the field definitions, the service accepts only types in this map and saves any other type as `text`. Registering a type here does not give it storage, validation or rendering; you must supply those separately.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$fieldTypes` | `array` | Map of type slug => label (`text`, `textarea`, `number`, `date`, `select`, `radio`, `url`, `multiselect`). |

**Return:** The field type map.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/ProfileFieldsService.php:61` | `array (8 keys: text, textarea, number, …)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/custom_profile_field_types', function ($fieldTypes) {
    // Change $fieldTypes here...
    return $fieldTypes;
}, 10, 1);
```

<a id="fluent-community-default-avatar"></a>

## `fluent_community/default_avatar`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 4
- **When it fires:** Filters the avatar URL used when a member has no usable profile image.

The default value depends on the call site. When Gravatar is off, it is the bundled `placeholder.png`. When Gravatar is on, it is a `ui-avatars.com` URL that `XProfile::getAvatarAttribute()` passes to `get_avatar_url()` as the `default` parameter. A falsy return is not safe everywhere. `XProfile::getAvatarAttribute()` falls back to the bundled placeholder. `User::getPhotoAttribute()` returns your value as it is. On the Gravatar path, `XProfile::getAvatarAttribute()` caches the resolved URL per user for a week. So existing members do not see a change at once.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$avatarUrl` | `string` | The default avatar URL for this context. |
| 2 | `$userId` | `int` | The user whose avatar the code resolves. |

**Return:** `string`: an absolute image URL. In `XProfile`, a falsy return falls back to the bundled placeholder image.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Models/User.php:114` | `FLUENT_COMMUNITY_PLUGIN_URL . 'assets/images/placeholder.png'` (mixed)<br>`$this->ID` (int) |
| Core | `fluent-community/app/Models/XProfile.php:187` | `FLUENT_COMMUNITY_PLUGIN_URL . 'assets/images/placeholder.png'` (mixed)<br>`$this->user_id` (int) |
| Core | `fluent-community/app/Models/XProfile.php:198` | `FLUENT_COMMUNITY_PLUGIN_URL . 'assets/images/placeholder.png'` (mixed)<br>`$this->user_id` (int) |
| Core | `fluent-community/app/Models/XProfile.php:223` | `'https://ui-avatars.com/api/' . esc_attr($displayName) . '/128'` (string)<br>`$this->user_id` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/default_avatar', function ($avatarUrl, $userId) {
    // Change $avatarUrl here, using the other arguments if needed...
    return $avatarUrl;
}, 10, 2);
```

<a id="fluent-community-default-members-per-page"></a>

## `fluent_community/default_members_per_page`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the page size that the portal's member lists start with.

The default is 24. The result is cast to an integer and clamped between 1 and 150. Zero, a negative number or a non-numeric value becomes 1, and a larger number becomes 150. The value goes to the portal app as a starting value. No query uses it directly.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$perPage` | `int` | Members per page. 24 by default. |

**Return:** `int`: cast, then clamped to 1-150.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:543` | `24` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/default_members_per_page', function ($perPage) {
    // Change $perPage here...
    return $perPage;
}, 10, 1);
```

<a id="fluent-community-default-profile-tab-route"></a>

## `fluent_community/default_profile_tab_route`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters which tab a member profile opens on.

The value reaches the portal as `portal_vars.default_profile_tab`. The portal looks it up in a fixed map of tab keys: `about`, `posts`, `spaces`, `comments` and `courses`. It ignores any other value, and the profile opens on the default tab. The portal redirects with `router.replace`, so the profile URL changes after the page loads.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$tab` | `string` | One of `about`, `posts`, `spaces`, `comments`, `courses`. Empty by default. |

**Return:** `string`: a known tab key, or an empty string to keep the default tab.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:791` | `''` (string) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/default_profile_tab_route', function ($tab) {
    // Change $tab here...
    return $tab;
}, 10, 1);
```

**Related:** [`fluent_community/portal_vars`](/hooks/filters/rendering#fluent-community-portal-vars)

<a id="fluent-community-leaderboard-api-response"></a>

## `fluent_community/leaderboard_api_response`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the `GET /leaderboard` response.

The payload holds a `leaderboard` list of exactly three boards. Each board has a `key` (`7_days`, `30_days` or `all_time`), a `title` and up to ten `items`. The controller has already dropped entries whose XProfile is missing or not active. The all-time pass may also have saved a corrected `total_points` before this filter runs. The boards come from a cache that lasts five minutes. Saving the leaderboard levels clears it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | The response payload, with a `leaderboard` key. |
| 2 | `$xProfiles` | `\FluentCommunity\Framework\Database\Orm\Collection` | The active XProfiles that appear on any board, keyed by `user_id`. |
| 3 | `$requestData` | `array` | All request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/LeaderBoard/Http/Controllers/LeaderBoardController.php:109` | `[ 'leaderboard' => $leaderBoard, ]` (array)<br>`$xProfiles` (XProfile)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/leaderboard_api_response', function ($response, $xProfiles, $requestData) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 3);
```

**Related:** [`fluent_community/user_level_upgraded`](/hooks/actions/members#fluent-community-user-level-upgraded)

<a id="fluent-community-max-profile-description-length"></a>

## `fluent_community/max_profile_description_length`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the maximum length of a member's profile bio.

The default is 5000. The controller measures the sanitised Markdown with `mb_strlen()` in UTF-8, so the limit counts characters, not bytes. A bio over the limit returns a validation error; the controller does not truncate it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$maxDescriptionLength` | `int` | The maximum bio length in characters. 5000 by default. |

**Return:** `int`: the limit.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ProfileController.php:429` | `5000` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/max_profile_description_length', function ($maxDescriptionLength) {
    // Change $maxDescriptionLength here...
    return $maxDescriptionLength;
}, 10, 1);
```

**Related:** [`fluent_community/max_profile_headline_length`](#fluent-community-max-profile-headline-length)

<a id="fluent-community-max-profile-headline-length"></a>

## `fluent_community/max_profile_headline_length`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the maximum length of a member's profile headline.

The default is 60. The controller measures the headline with `mb_strlen()`, so the limit counts characters. A headline over the limit returns a validation error; the controller does not truncate it. The headline is stored in `xprofile.meta`, so no column width limits the value.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$maxHeadlineLength` | `int` | The maximum headline length in characters. 60 by default. |

**Return:** `int`: the limit.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ProfileController.php:440` | `60` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/max_profile_headline_length', function ($maxHeadlineLength) {
    // Change $maxHeadlineLength here...
    return $maxHeadlineLength;
}, 10, 1);
```

**Related:** [`fluent_community/max_profile_description_length`](#fluent-community-max-profile-description-length)

<a id="fluent-community-member-name-error"></a>

## `fluent_community/member_name_error`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters why the display name of a member cannot be saved.

Core refuses a name longer than 100 characters, and a name that holds a link, because names go into emails. Return an empty string to accept a name core refused, or your own message to refuse one it allowed. The message is shown to the member.

**Return:** The message that explains the refusal, or an empty string when the name is allowed.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/ProfileHelper.php:236` | `$error` (mixed)<br>`$name` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/member_name_error', function ($error, $name) {
    // Change $error here, using the other arguments if needed...
    return $error;
}, 10, 2);
```

**Related:** [`fluent_community/reserved_usernames`](#fluent-community-reserved-usernames)

<a id="fluent-community-members-api-response"></a>

## `fluent_community/members_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the response of the members directory listing.

The filter runs only after the members page permission check passes, and only on the non-mention branch. The @-mention autocomplete returns through `fluent_community/mention_members_api_response` instead. Moderators can also filter by status; everyone else sees active profiles only. The paginator comes again as the second argument, and the request data comes third.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The response payload: the `members` paginator and `execution_time`. |
| 2 | `$members` | `mixed` | The paginated XProfile result. The payload holds it too. |
| 3 | `$requestData` | `array` | All request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/MembersController.php:155` | `[ 'members' => $members, 'execution_time' => microtime(true) - $start, ]` (array)<br>`$members` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/members_api_response', function ($data, $members, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 3);
```

**Related:** [`fluent_community/members_query_ref`](/hooks/actions/members#fluent-community-members-query-ref) · [`fluent_community/mention_members_api_response`](#fluent-community-mention-members-api-response)

<a id="fluent-community-mention-members-api-response"></a>

## `fluent_community/mention_members_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the @-mention autocomplete results.

This is a separate early-return branch of the members endpoint. A `mention` query parameter starts it. The viewer must be logged in. The results hold at most ten active profiles and never include the viewer. The request can name a space by `space` (slug) or `space_id`. The viewer must belong to that space, and the results come from its active members. Without a space, a viewer who cannot open the members page sees only members who share a space with them. The branch skips the members page permission check and `fluent_community/members_query_ref`. It runs `fluent_community/mention_members_query_ref` instead.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The response payload: a `members.data` list and `execution_time`. |
| 2 | `$requestData` | `array` | All request parameters, including `mention` and the space. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/MembersController.php:102` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/mention_members_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/members_api_response`](#fluent-community-members-api-response)

<a id="fluent-community-menu-groups-for-user"></a>

## `fluent_community/menu_groups_for_user`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the space groups and their spaces as one member's sidebar shows them.

The filter runs after the code applies visibility for the viewer. It removes secret spaces the viewer does not belong to. It marks private spaces the viewer is not in with `show_lock`. It drops groups with no visible spaces, unless the viewer is a space moderator. Community moderators skip the privacy checks for spaces that are not courses. Each group has `id`, `title`, `slug`, `logo` and a `children` list. An entry you add here skips those checks, so apply them yourself.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$formattedGroups` | `array` | The visible space groups. Each has a `children` list of spaces. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The viewing member, or `null` for a guest. |

**Return:** `array`: the group list.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:1547` | `$formattedGroups` (mixed)<br>`$user` (User) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/menu_groups_for_user', function ($formattedGroups, $user) {
    // Change $formattedGroups here, using the other arguments if needed...
    return $formattedGroups;
}, 10, 2);
```

**Related:** [`fluent_community/menu_groups`](/hooks/filters/spaces#fluent-community-menu-groups) · [`fluent_community/sidebar_menu_groups_config`](/hooks/filters/rendering#fluent-community-sidebar-menu-groups-config)

<a id="fluent-community-profile-all-memberships-api-response"></a>

## `fluent_community/profile_all_memberships_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the list of space IDs that a member actively belongs to.

The payload holds bare IDs under a `memberships` key, not space models. The portal uses it to set the membership state of many spaces at once. Only active memberships count. Secret spaces appear only when the viewer is the profile owner or a community moderator.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The response payload, with a `memberships` list of space IDs. |
| 2 | `$requestData` | `array` | All request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ProfileController.php:655` | `[ 'memberships' => $memberships, ]` (array)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/profile_all_memberships_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/profile_spaces_api_response`](#fluent-community-profile-spaces-api-response)

<a id="fluent-community-profile-link-providers-api-response"></a>

## `fluent_community/profile_link_providers_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the social link providers returned to the admin profile-links screen.

The response holds every registered provider, disabled ones too, so the screen can switch them back on. `ProfileHelper::socialLinkProviders(true)` is the enabled-only version that profiles use. Each provider has `title`, `icon_svg`, `placeholder`, `domain` and `enabled`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The response payload, with a `providers` map keyed by provider slug. |
| 2 | `$requestData` | `array` | All request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/AdminController.php:835` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/profile_link_providers_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/social_link_providers`](#fluent-community-social-link-providers) · [`fluent_community/update_profile_link_providers`](/hooks/actions/members#fluent-community-update-profile-link-providers)

<a id="fluent-community-profile-spaces-api-response"></a>

## `fluent_community/profile_spaces_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the spaces listed on a member profile.

Only active memberships appear. Secret spaces appear only to the profile owner and to community moderators. When a space hides its member count, viewers without `can_view_members` see a count of zero. Courses are not in this list; the separate profile courses endpoint serves them.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The response payload, with a `spaces` collection. |
| 2 | `$requestData` | `array` | All request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ProfileController.php:705` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/profile_spaces_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/profile_all_memberships_api_response`](#fluent-community-profile-all-memberships-api-response)

<a id="fluent-community-profile-view-data"></a>

## `fluent_community/profile_view_data`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the profile payload that the member profile page receives.

This is the main extension point for profiles, and Pro uses it most. Pro adds follower counts, custom fields, scheduled posts and moderation flags here. The handler trims the payload by visibility before the filter runs. When the viewer may not see the profile, the bio, website, social links and join date are absent. The account management keys appear only for the profile owner or a site admin. `profile_navs` is the tab list. `profile_nav_actions` is an empty array that extensions can fill.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$profile` | `array` | The profile payload, including `profile_navs` and `profile_nav_actions`. |
| 2 | `$xprofile` | `\FluentCommunity\App\Models\XProfile` | The profile being viewed. |
| 3 | `$isAdmin` | `bool` | Whether the viewer is a site administrator. Optional: several Pro callbacks register for two arguments only. |

**Return:** `array`: the profile payload. If you remove keys that the portal expects, the profile page breaks.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ProfileController.php:171` | `$profile` (mixed)<br>`$xprofile` (XProfile)<br>`$isAdmin` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/profile_view_data', function ($profile, $xprofile, $isAdmin) {
    // Change $profile here, using the other arguments if needed...
    return $profile;
}, 10, 3);
```

**Related:** [`fluent_community/update_profile_data`](#fluent-community-update-profile-data) · [`fluent_community/xprofile_public_fields`](#fluent-community-xprofile-public-fields)

<a id="fluent-community-public-display-name"></a>

## `fluent_community/public_display_name`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the name that the community shows for a member in public places.

The default is the community profile's `display_name`, with the WordPress user's `display_name` as the fallback. `User::getPublicDisplayName()` exists to keep a legal name out of notifications and emails. A careless override can leak that name again. The filter runs once per name lookup, with no caching. On a notification digest or an activity list, that is once per row, so keep the callback free of queries.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$name` | `string` | The resolved public name. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The member whose name is being resolved. |

**Return:** `string`: the display name. Callers escape it; this function does not.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Models/User.php:329` | `$name` (mixed)<br>`$this` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/public_display_name', function ($name, $user) {
    // Change $name here, using the other arguments if needed...
    return $name;
}, 10, 2);
```

<a id="fluent-community-reserved-usernames"></a>

## `fluent_community/reserved_usernames`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the list of usernames that members cannot claim.

The default list is large and covers administrative, role and routing names. The check lowercases the candidate and then runs a strict `in_array()` against the list. Entries with capital letters never match, so add lowercase entries. The check runs together with a minimum length of three characters and a uniqueness check against existing WordPress logins. Removing entries is risky: several defaults collide with portal route segments.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$reservedNames` | `array` | Lowercase reserved usernames. |

**Return:** `array`: a flat list of lowercase strings.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/ProfileHelper.php:219` | `array (129 items)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/reserved_usernames', function ($reservedNames) {
    // Change $reservedNames here...
    return $reservedNames;
}, 10, 1);
```

<a id="fluent-community-social-link-providers"></a>

## `fluent_community/social_link_providers`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the social link providers that members can add to their profile.

The map is keyed by provider slug. Each entry has `title`, `icon_svg`, `placeholder`, `domain` and `enabled`. Saved links are stored under these keys in `xprofile.meta.social_links`. If you rename a key, links already saved under the old key are orphaned. After the filter, the function sets `enabled` on every entry from a stored option and overwrites your value. When nothing is saved, the enabled providers are Instagram, Twitter/X, YouTube, LinkedIn and Facebook. So adding a provider here does not switch it on.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$links` | `array` | Provider definitions keyed by slug. |

**Return:** `array`: the provider map. The function runs each `icon_svg` through `CustomSanitizer::sanitizeSvg()` after the filter, and the portal renders it as markup.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/ProfileHelper.php:76` | `array (15 keys: instagram, twitter, youtube, …)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/social_link_providers', function ($links) {
    // Change $links here...
    return $links;
}, 10, 1);
```

**Related:** [`fluent_community/profile_link_providers_api_response`](#fluent-community-profile-link-providers-api-response) · [`fluent_community/update_profile_link_providers`](/hooks/actions/members#fluent-community-update-profile-link-providers)

<a id="fluent-community-space-members-api-response"></a>

## `fluent_community/space_members_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Filters the member listing for one space.

There are two call sites with the same payload shape but different contents. A request with `status=pending` returns pending join requests, but only for a viewer with `can_add_member`. The default path returns active members. Both carry `pending_count`, which stays 0 for viewers who cannot add members. The rows are `SpaceUserPivot` models with `xprofile` eager-loaded, not profiles. The paginator is also the second argument, and the request data is the third.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload: the `members` paginator and `pending_count`. |
| 2 | `$members` | `mixed` | The paginated membership rows, also present inside the payload. |
| 3 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:457` | `[ 'members' => $pendingRequests, 'pending_count' => $pendingCount, ]` (array)<br>`$pendingRequests` (array)<br>`$request->all()` (array) |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:499` | `[ 'members' => $spaceMembers, 'pending_count' => $pendingCount, ]` (array)<br>`$spaceMembers` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_members_api_response', function ($data, $members, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 3);
```

**Related:** [`fluent_community/space_non_members_api_response`](#fluent-community-space-non-members-api-response) · [`fluent_community/members_api_response`](#fluent-community-members-api-response)

<a id="fluent-community-space-non-members-api-response"></a>

## `fluent_community/space_non_members_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the list of site users who are not yet in a given space.

This list backs the admin add-member picker. It has two caps. An inner query takes at most 100 candidate IDs, and the outer query then paginates at 100. So it is a search-as-you-type source, not a complete directory. A call without a search returns an arbitrary 100 users. On multisite, the query keeps only users with capabilities on the current blog. A viewer without `list_users` sees only users with an active profile, and gets no email addresses. The rows are `User` models, not profiles.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload with a paginated `users` block. |
| 2 | `$requestData` | `array` | The full request parameters, including `search`. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:828` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_non_members_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/space_members_api_response`](#fluent-community-space-members-api-response)

<a id="fluent-community-space-page-manager-row"></a>

## `fluent_community/space_page/manager_row`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SpacePages/Services/SpacePageHelper.php:236` | `$row` (mixed)<br>`$page` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_page/manager_row', function ($row, $page) {
    // Change $row here, using the other arguments if needed...
    return $row;
}, 10, 2);
```

<a id="fluent-community-track-activity-throttle-seconds"></a>

## `fluent_community/track_activity_throttle_seconds`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters how many seconds must pass before a member's last-seen timestamp is written again.

The default is 300. The portal ticker polls every 45 to 75 seconds per session. Without this debounce, every poll would write to the profile. Lowering the value adds a lot of database load on a busy community. Return 0 to turn the debounce off. The value also sets how stale `last_activity` can be, and that moves the cut-off for unread posts.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$throttleSeconds` | `int` | Minimum seconds between `last_activity` writes. 300 by default. |

**Return:** `int`: seconds.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/ActivityMonitorHandler.php:119` | `300` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/track_activity_throttle_seconds', function ($throttleSeconds) {
    // Change $throttleSeconds here...
    return $throttleSeconds;
}, 10, 1);
```

**Related:** [`fluent_community/track_activity`](/hooks/actions/members#fluent-community-track-activity) · [`fluent_community/last_activity_date_for_unread_feeds`](/hooks/filters/feeds#fluent-community-last-activity-date-for-unread-feeds)

<a id="fluent-community-unread-badge-max-days"></a>

## `fluent_community/unread_badge_max_days`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:1598` | `14` (int)<br>`$xprofile` (XProfile) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/unread_badge_max_days', function ($param1, $xprofile) {
    // Change $param1 here, using the other arguments if needed...
    return $param1;
}, 10, 2);
```

<a id="fluent-community-update-profile-data"></a>

## `fluent_community/update_profile_data`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the profile attributes about to be saved from the profile edit form.

The filter runs early. The payload holds only `first_name`, `last_name`, `short_description` and `website`. It runs before the handler resolves the moderator-only fields, the username change and the display name. After the filter, the handler overwrites `display_name`, `short_description` and `meta` from the request, so setting them here has no effect. Other keys you add reach `$xProfile->fill()`, so only fillable columns such as `custom_fields` are saved. Pro uses this filter for custom profile fields and user moderation flags.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$updateData` | `array` | The attributes to save: `first_name`, `last_name`, `short_description`, `website`. |
| 2 | `$data` | `array` | The full submitted form data, including `headline` and `social_links`. |
| 3 | `$xProfile` | `\FluentCommunity\App\Models\XProfile` | The profile being edited. |
| 4 | `$currentUser` | `\FluentCommunity\App\Models\User` | The acting user, who may be a moderator editing someone else. Optional: some Pro callbacks register for three arguments. |

**Return:** `array`: the attribute map.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ProfileController.php:308` | `$updateData` (mixed)<br>`$data` (mixed)<br>`$xProfile` (XProfile)<br>`$currentUser` (User) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/update_profile_data', function ($updateData, $data, $xProfile, $currentUser) {
    // Change $updateData here, using the other arguments if needed...
    return $updateData;
}, 10, 4);
```

**Related:** [`fluent_community/profile_view_data`](#fluent-community-profile-view-data)

<a id="fluent-community-xprofile-public-fields"></a>

## `fluent_community/xprofile_public_fields`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the profile columns selected when a member is embedded in another response.

The list is the `select()` list for the `xprofile` relation in posts, comments, reactions, member listings and notifications. Every entry must be a real column on `fcom_xprofile`, or the query fails. The default set already depends on the privacy settings. `created_at` and `short_description` are added when profiles are viewable. `last_activity` is added when last-seen display is on. A column you add here is exposed everywhere at once.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$fields` | `array` | Column names on `fcom_xprofile`. |

**Return:** `array`: a flat list of column names. A column that does not exist causes an SQL error; the query does not ignore it.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/ProfileHelper.php:50` | `$fields` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/xprofile_public_fields', function ($fields) {
    // Change $fields here...
    return $fields;
}, 10, 1);
```

**Related:** [`fluent_community/profile_view_data`](#fluent-community-profile-view-data)

<a id="fluent-community-xprofile-badge"></a>

## `fluent_community/xprofile/badge`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the badge object exposed as `XProfile::$badge`.

It backs a model accessor that is in `$appends`. So it runs every time `$xprofile->badge` is read, which includes once per profile in any serialized member list. No callback in core or Pro uses it, and the default is null. It is an extension point with no implementation yet. The shipped Pro badge feature does not use it. Pro stores those badges per profile in xprofile meta under `badge_slug`. It sends them to the portal separately through the `user_badges` portal var.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$badge` | `mixed` | Null by default. |
| 2 | `$xprofile` | `\FluentCommunity\App\Models\XProfile` | The profile whose badge is being resolved. |

**Return:** The badge value to expose on the profile, or null for none. Keep the callback cheap, because it runs once per profile on every render.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Models/XProfile.php:241` | `null` (mixed)<br>`$this` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/xprofile/badge', function ($badge, $xprofile) {
    // Change $badge here, using the other arguments if needed...
    return $badge;
}, 10, 2);
```

