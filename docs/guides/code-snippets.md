---
title: Code Snippets
description: Short, checked snippets for common FluentCommunity tasks, such as changing the portal slug, checking a feature, managing space members and building portal links.
outline: [2, 3]
---

# Code Snippets

## Introduction

This page collects short snippets for jobs that come up often when you extend FluentCommunity. Each one uses a public helper or hook from the current source. Most helpers live in `FluentCommunity\App\Services\Helper`.

Put the snippets in a small plugin or a must-use plugin, not in FluentCommunity's own files, which updates replace. Constants go in `wp-config.php`.

The examples use a space named "Product Feedback" with ID `12` and a member with user ID `42`.

## Changing the Portal Slug

The portal lives at `/portal` by default. Admins can change the slug in the portal settings. To fix it in code, define `FLUENT_COMMUNITY_PORTAL_SLUG` in `wp-config.php`:

```php
define('FLUENT_COMMUNITY_PORTAL_SLUG', 'community');
```

The constant wins over the saved setting, and the settings screen can no longer change the slug. After you add or change it, go to **Settings > Permalinks** in WordPress and click **Save Changes**, so WordPress rebuilds its rewrite rules.

To serve the portal from the site root, set the constant to an empty string:

```php
define('FLUENT_COMMUNITY_PORTAL_SLUG', '');
```

An empty slug works only through the constant. The [`fluent_community/portal_slug`](/hooks/filters/settings#fluent-community-portal-slug) filter can also change the slug, after the constant is applied.

## Adding CSS or Scripts to the Portal

The portal does not run `wp_head()` or `wp_footer()` by default, so `wp_enqueue_style()` calls from your theme do not reach it. Print your code with the portal's own actions instead. For example, a thin border under the header bar:

```php
add_action('fluent_community/portal_head', function () {
    ?>
    <style>
        .fcom_top_menu {
            border-bottom: 2px solid #19283a;
        }
    </style>
    <?php
});
```

Use `fluent_community/portal_footer` for scripts. [Theme Compatibility](/guides/theme-compatibility) lists every rendering hook and shows how to turn `wp_head()` back on.

## Checking Whether a Feature Is On

`Helper::isFeatureEnabled()` returns `true` when a feature in **Settings > Features & Addons** is on:

```php
use FluentCommunity\App\Services\Helper;

if (Helper::isFeatureEnabled('course_module')) {
    // Add your course-related code...
}
```

The feature keys are `course_module`, `leader_board_module`, `certificates_module`, `course_reviews_module`, `giphy_module`, `emoji_module`, `cloud_storage`, `invitation`, `user_badge`, `has_crm_sync`, `content_moderation`, `followers_module`, `custom_profile_fields` and `pwa_module`. Without FluentCommunity Pro, `leader_board_module`, `giphy_module`, `emoji_module`, `cloud_storage`, `user_badge`, `followers_module`, `custom_profile_fields` and `pwa_module` always return `false`, whatever is saved.

## Adding and Removing Space Members

`Helper::addToSpace()` adds a user to a space. It takes the space ID (or a space model), the user ID, the role and who made the change:

```php
use FluentCommunity\App\Services\Helper;

Helper::addToSpace(12, 42, 'member', 'by_admin');
```

The role is `member`, `moderator` or `admin`. The last argument is `self` (the default) or `by_admin`, and is passed on to the hooks. The helper does these things:

- It creates the member's community profile if it is missing.
- It fires [`fluent_community/space/joined`](/hooks/actions/spaces#fluent-community-space-joined), as a join from the portal does.
- It returns `false` if the space or user does not exist, or if the user is already an active member. It does not change an active member's role.
- It approves a pending join request: the member becomes active.

`Helper::removeFromSpace()` removes the user and fires [`fluent_community/space/user_left`](/hooks/actions/spaces#fluent-community-space-user-left):

```php
Helper::removeFromSpace(12, 42, 'by_admin');
```

It returns `false` when the user was not an active member. For courses, use `CourseHelper::enrollCourse($courseId, $userId, 'by_admin')` and `CourseHelper::leaveCourse($courseId, $userId, 'by_admin')` from `FluentCommunity\Modules\Course\Services\CourseHelper`. They fire the course hooks, such as [`fluent_community/course/enrolled`](/hooks/actions/courses#fluent-community-course-enrolled).

For example, to add every new WordPress user to the "Product Feedback" space:

```php
use FluentCommunity\App\Services\Helper;

add_action('user_register', function ($userId) {
    Helper::addToSpace(12, $userId, 'member', 'by_admin');
}, 10, 1);
```

## Getting a Member's Spaces

Two helpers list a user's spaces. They count different things:

```php
use FluentCommunity\App\Services\Helper;

$spaceIds = Helper::getUserSpaceIds(42); // [12, 15, 31]
$spaces   = Helper::getUserSpaces(42);   // A collection of Space models
```

| Helper | Returns | Includes courses | Includes pending join requests |
| --- | --- | --- | --- |
| `getUserSpaceIds($userId)` | An array of IDs | Yes | No |
| `getUserSpaces($userId)` | A collection of `Space` models | No | Yes |

Both use the current user when you leave out the user ID.

## Building Portal URLs

`Helper::baseUrl()` builds a portal URL from a path. It uses the current slug, so the link survives a slug change:

```php
use FluentCommunity\App\Services\Helper;

Helper::baseUrl('/');                            // https://example.com/portal/
Helper::baseUrl('/space/product-feedback/home'); // https://example.com/portal/space/product-feedback/home
```

If you have a space model, `$space->getPermalink()` returns the same space URL.

When the `fluent_community/portal_route_type` filter returns `hash`, `baseUrl()` puts `#/` before the path, as in `https://example.com/portal/#/space/product-feedback/home`. Build your links with `baseUrl()` and they follow that setting too.
