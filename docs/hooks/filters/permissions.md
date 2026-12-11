---
title: "Permissions Filters"
description: "Permissions filter hooks for FluentCommunity."
---

# Permissions Filters

10 unique filter hooks currently map to this category, across 24 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/bulk_members/can_create_wp_users`](#fluent-community-bulk-members-can-create-wp-users) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/BulkMemberHelper.php:488` |
| [`fluent_community/can_access_portal`](#fluent-community-can-access-portal) | Core | 8 | `fluent-community/app/Services/Helper.php:1020` |
| [`fluent_community/can_view_comments_{feed}`](#fluent-community-can-view-comments-feed) | Core | 1 | `fluent-community/app/Services/FeedsHelper.php:150` |
| [`fluent_community/can_view_leaderboard_members`](#fluent-community-can-view-leaderboard-members) | Core | 3 | `fluent-community/app/Functions/Utility.php:410` |
| [`fluent_community/can_view_members_page`](#fluent-community-can-view-members-page) | Core | 3 | `fluent-community/app/Functions/Utility.php:395` |
| [`fluent_community/can_view_user_profile`](#fluent-community-can-view-user-profile) | Core | 3 | `fluent-community/app/Functions/Utility.php:425` |
| [`fluent_community/space_page/can_view_page`](#fluent-community-space-page-can-view-page) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SpacePages/Services/SpacePageHelper.php:57` |
| [`fluent_community/super_admin_capability`](#fluent-community-super-admin-capability) | Core | 1 | `fluent-community/app/Services/Helper.php:266` |
| [`fluent_community/user/permissions`](#fluent-community-user-permissions) | Core | 2 | `fluent-community/app/Models/User.php:525` |
| [`fluent_community/user/space/permissions`](#fluent-community-user-space-permissions) | Core | 1 | `fluent-community/app/Models/User.php:666` |

<a id="fluent-community-bulk-members-can-create-wp-users"></a>

## `fluent_community/bulk_members/can_create_wp_users`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Decides whether the caller may create WordPress accounts for the members it imports or the certificates it issues.

The default is `current_user_can('create_users')`. The filter does not run at all unless the caller can also `list_users`, because a created row next to a failed row would show which addresses already have an account. Two paths ask this: bulk member import, and the "create an account" option of a manual certificate. A community manager or course manager role grants neither capability, so both paths refuse by default for those roles. Linking an existing account by email never asks.

**Return:** `true` to let the caller create accounts, `false` to refuse.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/BulkMemberHelper.php:488` | `current_user_can('create_users')` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/bulk_members/can_create_wp_users', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

<a id="fluent-community-can-access-portal"></a>

## `fluent_community/can_access_portal`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 8
- **When it fires:** Filters whether a user may access the community portal at all.

`Helper::canAccessPortal()` applies it at every return point. A callback sees the decision but not the reason. The access level, the role check and the active-profile check are all reduced to one boolean before the filter runs. No user ID is passed, so find the user yourself if you need it. A callback that always returns `true` also opens the portal to logged-out visitors.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$canAccess` | `bool` | The decision from the access level, the role list and the profile status. |

**Return:** `bool`. Return `true` to allow portal access, `false` to deny it. The value is used as it is, so return a real boolean.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:1020` | `true` (bool) |
| Core | `fluent-community/app/Services/Helper.php:1028` | `false` (bool) |
| Core | `fluent-community/app/Services/Helper.php:1032` | `true` (bool) |
| Core | `fluent-community/app/Services/Helper.php:1036` | `true` (bool) |
| Core | `fluent-community/app/Services/Helper.php:1044` | `false` (bool) |
| Core | `fluent-community/app/Services/Helper.php:1050` | `false` (bool) |
| Core | `fluent-community/app/Services/Helper.php:1054` | `true` (bool) |
| Core | `fluent-community/app/Services/Helper.php:1063` | `$result` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/can_access_portal', function ($canAccess) {
    // Change $canAccess here...
    return $canAccess;
}, 10, 1);
```

**Related:** [`fluent_community/super_admin_capability`](#fluent-community-super-admin-capability)

<a id="fluent-community-can-view-comments-feed"></a>

## `fluent_community/can_view_comments_{feed}`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether a post, lesson or space page shows its comments.

The placeholder is `$feed->type`. For example, it is `fluent_community/can_view_comments_text` for ordinary posts and `fluent_community/can_view_comments_course_lesson` for lessons. Pro uses `fluent_community/can_view_comments_space_page`. There is no unsuffixed variant. `FeedsHelper::commentsVisible()` applies it. The default is `true` for a normal post. For an opt-in type (a lesson or a space page) the default is that row's comments setting. A third argument, `$user`, is the reader when it is not the current user, for example a notification recipient, and `null` otherwise. If you return `false`, the comment list and the comment reactions list come back empty, not as an error. Editing a comment or reacting to it returns a 403, and the single-comment view returns a 404. Search results drop the post's comments, and notifications about its comments are not sent. On the comment list endpoint, the post has already passed its own visibility check.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$canViewComments` | `bool` | Whether to show the comments. `true` for a normal post; the comments setting for a lesson or space page. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post, lesson or space page that the comments belong to. |

**Return:** `bool`. A falsy value hides the comments.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/FeedsHelper.php:150` | `$visible` (mixed)<br>`$feed` (Feed)<br>`$user` (User) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/can_view_comments_{feed}', function ($canViewComments, $feed) {
    // Change $canViewComments here, using the other arguments if needed...
    return $canViewComments;
}, 10, 2);
```

**Related:** [`fluent_community/user/space/permissions`](#fluent-community-user-space-permissions)

<a id="fluent-community-can-view-leaderboard-members"></a>

## `fluent_community/can_view_leaderboard_members`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Filters whether the current user may see the member list on the leaderboard.

The default comes from the `leaderboard_members_visibility` privacy setting, with the same logic as the members-page check. The filter controls who sees the ranked members. It does not turn the leaderboard feature on or off.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$canView` | `bool` | The decision from the privacy setting. |
| 2 | `$pageStatus` | `string` | The `leaderboard_members_visibility` setting: `everybody`, `logged_in`, or a moderator-only value. |

**Return:** `bool`. Return `true` to allow viewing.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:410` | `true` (bool)<br>`$pageStatus` (mixed) |
| Core | `fluent-community/app/Functions/Utility.php:414` | `is_user_logged_in()` (mixed)<br>`$pageStatus` (mixed) |
| Core | `fluent-community/app/Functions/Utility.php:417` | `Helper::isModerator()` (mixed)<br>`$pageStatus` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/can_view_leaderboard_members', function ($canView, $pageStatus) {
    // Change $canView here, using the other arguments if needed...
    return $canView;
}, 10, 2);
```

**Related:** [`fluent_community/can_view_members_page`](#fluent-community-can-view-members-page)

<a id="fluent-community-can-view-members-page"></a>

## `fluent_community/can_view_members_page`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Filters whether the current user may view the members directory.

The default comes from the `members_page_status` privacy setting. It has the same three cases as the profile and leaderboard checks. The filter controls the directory page only. `fluent_community/can_view_user_profile` controls single profiles.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$canView` | `bool` | The decision from the privacy setting. |
| 2 | `$pageStatus` | `string` | The `members_page_status` setting: `everybody`, `logged_in`, or a moderator-only value. |

**Return:** `bool`. Return `true` to allow viewing.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:395` | `true` (bool)<br>`$pageStatus` (mixed) |
| Core | `fluent-community/app/Functions/Utility.php:399` | `is_user_logged_in()` (mixed)<br>`$pageStatus` (mixed) |
| Core | `fluent-community/app/Functions/Utility.php:402` | `Helper::isModerator()` (mixed)<br>`$pageStatus` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/can_view_members_page', function ($canView, $pageStatus) {
    // Change $canView here, using the other arguments if needed...
    return $canView;
}, 10, 2);
```

**Related:** [`fluent_community/can_view_user_profile`](#fluent-community-can-view-user-profile) · [`fluent_community/can_view_leaderboard_members`](#fluent-community-can-view-leaderboard-members)

<a id="fluent-community-can-view-user-profile"></a>

## `fluent_community/can_view_user_profile`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Filters whether the current user may view a member profile page.

The default comes from the `profile_page_visibility` privacy setting. `everybody` gives `true` and `logged_in` gives the login state. Any other value means "own profile or moderator". The plugin passes `$pageStatus` so you can relax one mode without hard-coding the others. `$targetUserId` is often `null`. The own-profile check compares it with a strict `===`, so a string ID does not match.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$canView` | `bool` | The decision from the privacy setting. |
| 2 | `$pageStatus` | `string` | The `profile_page_visibility` setting: `everybody`, `logged_in`, or a moderator-only value. |
| 3 | `$targetUserId` | `int` | The profile owner's user ID. It can be `null` when the caller did not supply one. |

**Return:** `bool`. Return `true` to allow viewing.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:425` | `true` (bool)<br>`$pageStatus` (mixed)<br>`$targetUserId` (int) |
| Core | `fluent-community/app/Functions/Utility.php:429` | `is_user_logged_in()` (mixed)<br>`$pageStatus` (mixed)<br>`$targetUserId` (int) |
| Core | `fluent-community/app/Functions/Utility.php:434` | `($isOwn &#124;&#124; Helper::isModerator())` (mixed)<br>`$pageStatus` (mixed)<br>`$targetUserId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/can_view_user_profile', function ($canView, $pageStatus, $targetUserId) {
    // Change $canView here, using the other arguments if needed...
    return $canView;
}, 10, 3);
```

**Related:** [`fluent_community/can_view_members_page`](#fluent-community-can-view-members-page)

<a id="fluent-community-space-page-can-view-page"></a>

## `fluent_community/space_page/can_view_page`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SpacePages/Services/SpacePageHelper.php:57` | `$canView` (mixed)<br>`$page` (mixed)<br>`$space` (Space)<br>`$user` (User) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_page/can_view_page', function ($canView, $page, $space, $user) {
    // Change $canView here, using the other arguments if needed...
    return $canView;
}, 10, 4);
```

<a id="fluent-community-super-admin-capability"></a>

## `fluent_community/super_admin_capability`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the WordPress capability that marks a FluentCommunity super admin.

The default is `manage_options`, and the plugin checks it with `user_can()`. If you return an empty or falsy value, `Helper::isSuperAdmin()` returns `false` for everyone. This turns off the super-admin override across the plugin, and it is the supported way to do so. This capability is separate from the community `admin` role. The plugin stores that role per member and does not derive it from WordPress capabilities.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$capability` | `string` | The capability to test. `manage_options` by default. |

**Return:** `string`. A WordPress capability name, or a falsy value to turn off the super-admin check.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:266` | `'manage_options'` (string) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/super_admin_capability', function ($capability) {
    // Change $capability here...
    return $capability;
}, 10, 1);
```

**Related:** [`fluent_community/user/permissions`](#fluent-community-user-permissions)

<a id="fluent-community-user-permissions"></a>

## `fluent_community/user/permissions`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Filters the permission map that comes from a user's community roles.

`User::getRolePermissions()` applies it at both of its return points. A user with no community role takes the early return. That user gets only `['read' => true]` and an empty `$roles` array, so your callback must handle a map without the usual keys. The plugin caches the result per user for the request. The Vue app receives it as `appVars.permissions`, so anything you add here is visible to the front end.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$permissions` | `array` | Permission keys mapped to booleans, for example `community_admin`, `delete_any_feed`, `course_creator`. |
| 2 | `$roles` | `array` | The user's community role slugs. Empty for a user with no community role. |
| 3 | `$user` | `\FluentCommunity\App\Models\User` | The user that the permissions belong to. |

**Return:** `array`, the permission map. Keep the existing keys unless you want to revoke them, because several controllers read them directly.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Models/User.php:525` | `[ 'read' => true, ]` (array)<br>`$roles` (mixed)<br>`$this` (mixed) |
| Core | `fluent-community/app/Models/User.php:552` | `$permissions` (mixed)<br>`$roles` (mixed)<br>`$this` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/user/permissions', function ($permissions, $roles, $user) {
    // Change $permissions here, using the other arguments if needed...
    return $permissions;
}, 10, 3);
```

**Related:** [`fluent_community/super_admin_capability`](#fluent-community-super-admin-capability)

<a id="fluent-community-user-space-permissions"></a>

## `fluent_community/user/space/permissions`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the permission map a user holds inside one space.

This is separate from the site-wide `fluent_community/user/permissions`. The plugin builds it per space and per role, and the space endpoints return it as the space's `permissions`. Four different maps reach the filter. A non-member and a pending member get a short read-only set. A `member` or `student` gets the posting, commenting and viewing keys. A space `admin` or `moderator` gets the full set, with `community_admin`, the `*_any_feed` and `*_any_comment` keys and the add and remove member flags. Check that a key exists before you rely on it. The plugin adds `is_member` just before the filter, and it is the reliable way to tell members from non-members. Several controllers read these keys directly for authorisation. If you remove a key, the user is denied access, not just shown fewer controls. Guests do not reach this filter.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$permissions` | `array` | Permission keys mapped to booleans for this space. |
| 2 | `$space` | `\FluentCommunity\App\Models\BaseSpace` | The space that the permissions apply to. |
| 3 | `$role` | `string` | The user's role in the space: `admin`, `moderator`, `member`, `student`, `pending`, or empty for a non-member. |
| 4 | `$user` | `\FluentCommunity\App\Models\User` | The user that the permissions belong to. |

**Return:** `array`, the permission map.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Models/User.php:666` | `$permissions` (mixed)<br>`$space` (Space)<br>`$role` (mixed)<br>`$this` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/user/space/permissions', function ($permissions, $space, $role, $user) {
    // Change $permissions here, using the other arguments if needed...
    return $permissions;
}, 10, 4);
```

**Related:** [`fluent_community/user/permissions`](#fluent-community-user-permissions)

