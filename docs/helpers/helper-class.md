---
title: Helper Class
description: Reference for FluentCommunity\App\Services\Helper, the static helper class for portal URLs, access checks, space membership, media and formatting.
outline: [2, 3]
---

# Helper Class Reference

`FluentCommunity\App\Services\Helper` is a class of static methods that FluentCommunity uses everywhere: portal URLs, access checks, space membership, media lookup and formatting. Add-ons can call the same methods. You do not create an instance. Import the class and call each method statically:

```php
use FluentCommunity\App\Services\Helper;

$membersUrl = Helper::baseUrl('members'); // 'https://example.com/portal/members'
```

Call these methods after FluentCommunity has loaded, for example in a `fluent_community/portal_loaded` or `fluent_community/on_wp_init` callback, or later. The results on this page come from a site at `https://example.com` with the default portal slug `portal`.

## Portal URLs and Routing

### `authUrl($form = 'login', $args = [])`

Returns the URL of the login, sign-up or password-reset form. `$form` is `'login'`, `'register'` or `'reset_password'`. `$args` adds query arguments; pass raw values, because the method URL-encodes them:

```php
Helper::authUrl();           // 'https://example.com/portal/login'
Helper::authUrl('register', [
    'redirect_to' => 'https://example.com/portal/space/product-feedback/home',
]); // 'https://example.com/portal/signup?redirect_to=https%3A%2F%2Fexample.com%2Fportal%2Fspace%2Fproduct-feedback%2Fhome'
```

The readable paths (`/login`, `/signup`, `/reset-password`) need pretty permalinks and history routing. Without them, the method returns the query form, such as `https://example.com/portal/?fcom_action=auth&form=register`. The `fluent_community/auth_paths` filter changes the path slugs. The `FLUENT_COMMUNITY_ACTION_KEY` constant or the `fluent_community/action_query_key` filter changes the `fcom_action` key.

### `baseUrl($path = '')`

Returns the portal URL with `$path` appended:

```php
Helper::baseUrl();                               // 'https://example.com/portal/'
Helper::baseUrl('members');                      // 'https://example.com/portal/members'
Helper::baseUrl('space/product-feedback/home');  // 'https://example.com/portal/space/product-feedback/home'
```

When the route type is `hash` (see [`getPortalRouteType()`](#getportalroutetype)), the path goes after `#/`: `https://example.com/portal/#/members`. The `fluent_community/base_url` filter changes the base URL before the path is added.

### `getPortalRequestPath($requestUri)`

Returns the portal route for a request path, or `false` when the path does not belong to the portal. `PortalHandler` calls it only when the portal runs at the site root (an empty portal slug), with the request path from `$wp->request`:

```php
// On a site whose portal slug is '' (portal at the site root):
Helper::getPortalRequestPath('');                             // 'portal_home'
Helper::getPortalRequestPath('members');                      // 'members'
Helper::getPortalRequestPath('space/product-feedback/home');  // 'space/product-feedback/home'
Helper::getPortalRequestPath('hello-world');                  // false
```

A path matches when its first segment is one of the portal route paths (`members`, `space`, `courses`, `u` and others). The `fluent_community/app_route_paths` filter changes that list. With a non-empty slug, use [`getPortalSlug()`](#getportalslug-forroute-false) to match requests instead: this method returns `false` for `portal/members`.

### `getPortalRouteType()`

Returns the routing mode of the portal app:

```php
Helper::getPortalRouteType(); // 'WebHistory'
```

The `fluent_community/portal_route_type` filter changes it. The only other value the code checks for is `'hash'`, which puts portal paths after `#/`.

### `getPortalSlug($forRoute = false)`

Returns the portal slug. With `$forRoute` set to `true`, the slug also carries the sub-directory of a WordPress site installed in one, for route matching:

```php
Helper::getPortalSlug();     // 'portal'
Helper::getPortalSlug(true); // 'blog/portal' on a site installed at https://example.com/blog
```

The slug comes from the portal settings (default `portal`). The `FLUENT_COMMUNITY_PORTAL_SLUG` constant in `wp-config.php` overrides the setting, and the `fluent_community/portal_slug` filter runs last. An empty slug puts the portal at the site root.

### `isHeadless()`

Returns whether the portal renders as its own page, without the active theme's header, footer and `wp_head()` output:

```php
Helper::isHeadless(); // true
```

FluentCommunity adds `__return_true` to the `fluent_community/portal_page_headless` filter, so headless is the default. A callback that returns `false` at a later priority switches the portal to classic mode, which renders inside the theme.

### `restUrl($path = '')`

Returns a URL in FluentCommunity's REST API. Use it instead of `rest_url('fluent-community/v2/...')`, because a host can change the namespace:

```php
Helper::restUrl();        // 'https://example.com/wp-json/fluent-community/v2'
Helper::restUrl('feeds'); // 'https://example.com/wp-json/fluent-community/v2/feeds'
```

The `FLUENT_COMMUNITY_REST_NAMESPACE` constant changes `fluent-community` to another namespace. Define it before the plugin loads.

## Users and Access

### `canAccessPortal($userId = null, $requireActiveProfile = true)`

Returns whether a user may open the portal. With no `$userId`, it checks the current user:

```php
if (!Helper::canAccessPortal(42)) {
    return; // User 42 cannot open the portal.
}
```

The answer follows the portal's access setting:

| Access level | Result |
| --- | --- |
| `public` | `true` for everyone, including guests |
| `logged_in` | `true` for any logged-in user |
| `role_based` | `true` for users who can `edit_pages`, and for users with an allowed role and an active community profile |

With `$requireActiveProfile` set to `false`, the role-based check skips the profile status. Guests get `false` unless the portal is public. Every result passes through the `fluent_community/can_access_portal` filter, which receives only the result.

### `getCurrentProfile($cached = true)`

Returns the current user's [`XProfile`](/database/models/x-profile) model, or `null` for a guest or a user without a community profile:

```php
$profile = Helper::getCurrentProfile();

$username = $profile ? $profile->username : ''; // 'jane'
```

The method keeps the profile for the rest of the request. Pass `false` to read it again from the database.

### `getCurrentUser($cached = true)`

Returns the current user as a FluentCommunity [`User`](/database/models/user) model, or `false` for a guest:

```php
$user = Helper::getCurrentUser();

$permissions = $user ? $user->getPermissions() : []; // ['read' => true, ...]
```

The method keeps one model per user ID for the request. Pass `false` to load it again.

### `getUser($userId = null)`

Returns the [`User`](/database/models/user) model for `$userId`. An empty ID or the current user's ID returns the cached current user, as [`getCurrentUser()`](#getcurrentuser-cached-true) does:

```php
$user = Helper::getUser(42); // FluentCommunity\App\Models\User, or null if user 42 does not exist
```

### `isModerator($user = null)`

Returns whether a user has community moderator access. Pass a [`User`](/database/models/user) model, not an ID. With no argument, it checks the current user:

```php
Helper::isModerator();                    // true for the current user if they are a moderator
Helper::isModerator(Helper::getUser(42)); // false
```

Users with the community `admin` or `moderator` role, and WordPress super admins (see below), have moderator access. The `fluent_community/user/permissions` filter can change the `community_moderator` permission.

### `isSiteAdmin($userId = null, $user = null)`

Returns `true` for a super admin, or for a user whose community role is `admin`:

```php
Helper::isSiteAdmin(42); // false
```

Pass the `User` model as `$user` when you already have it, to save a database lookup.

### `isSuperAdmin($userId = null)`

Returns whether a WordPress user has the community super-admin capability. With no `$userId`, it checks the current user:

```php
Helper::isSuperAdmin(1); // true for a WordPress administrator
```

The capability is `manage_options` by default. The `fluent_community/super_admin_capability` filter changes it. If the filter returns an empty value, the method returns `false` for every user.

## Spaces and Membership

These methods work on spaces and on courses, because FluentCommunity stores a course as a space with the type `course`. For reading meta on a space you already loaded, use the model methods instead, such as `BaseSpace::getCustomMeta()` (see [BaseSpace](/database/models/base-space)).

### `addToSpace($space, $userId, $role = 'member', $by = 'self', $skipSync = false)`

Adds a user to a space or enrolls them in a course. `$space` is a space ID or a `BaseSpace` model. Returns `true` when it adds or reactivates the membership:

```php
Helper::addToSpace(12, 42, 'member', 'by_admin'); // true
Helper::addToSpace(12, 42, 'member', 'by_admin'); // false: user 42 is already an active member
```

The method:

1. Returns `false` when the space or the WordPress user does not exist.
2. Creates or syncs the user's community profile, unless `$skipSync` is `true`.
3. Changes the role `member` to `student` when the space is a course.
4. Reactivates an inactive or scheduled membership. It keeps an existing `admin` or `moderator` role.
5. Fires [`fluent_community/space/joined`](/hooks/actions/spaces#fluent-community-space-joined) for a space or [`fluent_community/course/enrolled`](/hooks/actions/courses#fluent-community-course-enrolled) for a course, with the space, the user ID, `$by` and the membership row.

`$by` tells listeners who made the change. The plugin uses `'self'` and `'by_admin'`. The method does not check the current user's permissions, so check them before you call it from a request.

### `getSpaceMeta($spaceId, $key, $default = null)`

<a id="getspacemeta-spaceid-key-default-null-and-updatespacemeta-spaceid-key-value"></a>

Returns a meta value stored for a space in the `fcom_meta` table, or `$default` when there is none:

```php
Helper::getSpaceMeta(12, '_my_addon_slack', []); // ['enabled' => 'yes', 'webhook_url' => '...']
```

### `getUserSpaceIds($userId = null)`

Returns the IDs of the spaces and courses where the user has an active membership. With no `$userId`, it uses the current user:

```php
Helper::getUserSpaceIds(42); // ['3', '12', '18']
```

The IDs come back as strings from the database. Cast them with `array_map('intval', ...)` before a strict comparison.

### `getUserSpaces($userId = null)`

Returns a collection of the [`Space`](/database/models/space) models the user belongs to. With no `$userId`, it uses the current user:

```php
$names = Helper::getUserSpaces(42)->pluck('title')->toArray(); // ['Product Feedback', 'Announcements']
```

It returns community spaces only, not courses. It does not filter by membership status, so the result includes pending memberships. Use [`getUserSpaceIds()`](#getuserspaceids-userid-null) for active memberships only.

### `isUserInSpace($userId, $spaceId)`

Returns `true` when the user has an active membership in the space or course:

```php
Helper::isUserInSpace(42, 12); // true
Helper::isUserInSpace(0, 12);  // false
```

Pending and scheduled memberships return `false`. An empty user or space ID returns `false` without a query.

### `removeFromSpace($space, $userId, $by = 'self')`

Removes a user from a space or a course. `$space` is a space ID or a `BaseSpace` model. Returns `true` when it removed a membership:

```php
Helper::removeFromSpace(12, 42, 'by_admin'); // true
```

The method deletes the membership row and refreshes the user's cached list of spaces. Then it fires [`fluent_community/space/user_left`](/hooks/actions/spaces#fluent-community-space-user-left) for a space or [`fluent_community/course/student_left`](/hooks/actions/courses#fluent-community-course-student-left) for a course. For a course enrollment that has not opened yet, it deletes the scheduled row and fires `fluent_community/course/scheduled_enrollment_removed` instead. It returns `false` when the user, the space or the membership does not exist. Like `addToSpace()`, it does not check permissions.

### `updateSpaceMeta($spaceId, $key, $value)`

Creates or updates a meta value for a space in the `fcom_meta` table, and returns the `Meta` model:

```php
Helper::updateSpaceMeta(12, '_my_addon_slack', [
    'enabled'     => 'yes',
    'webhook_url' => $webhookUrl,
]);
```

The method does not check that the space exists. Validate `$value` before you store it.

## Media

### `getMediaFromUrl($url)`

Returns the [`Media`](/database/models/media) model for a FluentCommunity media URL, or `null`. The method reads the `media_key` query argument of the URL:

```php
$media = Helper::getMediaFromUrl($imageUrl); // FluentCommunity\App\Models\Media, or null
```

`$url` can also be an array with `url` and `provider` keys, as the portal sends attached images. The method returns `null` for the `giphy` provider, for an empty URL, and for a URL without a `media_key`.

### `getMediaItemsFromUrl($urls)`

Returns the `Media` models for a list of URLs, keeping only fresh uploads:

```php
$mediaItems = Helper::getMediaItemsFromUrl($imageUrls); // [Media, Media]
```

It skips media that is already active, because an active row belongs to another post or comment. URLs that resolve to nothing are left out.

### `removeMediaByUrl($url = '', $subObjectId = null)`

Queues deletion of the media rows that have this URL and this `sub_object_id`:

```php
Helper::removeMediaByUrl($imageUrl, $commentId);
```

The method does nothing when either argument is empty. It fires the `fluent_community/remove_medias_by_url` action, and FluentCommunity's own listener queues the matching rows for deletion.

## Content and Formatting

### `convertPhpDateToDayJSFormay($phpFormat)`

Converts a PHP date format into a [Day.js](https://day.js.org/docs/en/display/format) format, for passing to the portal's JavaScript. The method name has a typo (`Formay`) in the code:

```php
Helper::convertPhpDateToDayJSFormay('F j, Y g:i a'); // 'MMMM D, YYYY h:mm a'
```

PHP tokens without a Day.js equivalent, such as `N`, become empty strings.

### `getDateFormatter($isDayJs = false)`

<a id="getdateformatter-isdayjs-false-and-gettimeformatter-isdayjs-false"></a>

Returns the site's date format from **Settings > General**. With `$isDayJs` set to `true`, it returns the Day.js format:

```php
Helper::getDateFormatter();     // 'F j, Y'
Helper::getDateFormatter(true); // 'MMMM D, YYYY'
```

### `getHumanExcerpt($content, $length = 100)`

Returns plain text from Markdown or HTML, cut to `$length` characters with `...` added:

```php
Helper::getHumanExcerpt('**Welcome** to the [Product Feedback](https://example.com) space.', 30);
// 'Welcome to the Product Feedbac...'
```

The method removes Markdown marks and HTML tags, keeps the text of links and the alt text of images, and joins lines with single spaces. Empty content returns `''`. The result is not escaped: use `esc_html()` when you print it.

### `getTimeFormatter($isDayJs = false)`

Returns the site's time format from **Settings > General**. With `$isDayJs` set to `true`, it returns the Day.js format:

```php
Helper::getTimeFormatter();     // 'g:i a'
Helper::getTimeFormatter(true); // 'h:mm a'
```

### `htmlToMd($html)`

Changes HTML links into Markdown links and leaves all other HTML as it is:

```php
Helper::htmlToMd('<a href="https://example.com/docs">Docs</a>'); // '[Docs](https://example.com/docs)'
```

It is a single regular expression, not a full HTML-to-Markdown converter.

## Menus and Navigation

### `getFeedLinks()`

<a id="getfeedlinks-and-updatefeedlinks-links"></a>

Returns the stored feed links, as an array:

```php
$links = Helper::getFeedLinks(); // [] when no links are saved
```

The links are stored in `fcom_meta` as the `feed_links` option row. The method returns every saved link. `getEnabledFeedLinks()` returns only the links the current user may see.

### `getMenuItemsGroup($context = 'view')`

Returns the portal sidebar menu, as four groups:

```php
$menu = Helper::getMenuItemsGroup();

array_keys($menu);                  // ['mainMenuItems', 'profileDropdownItems', 'afterCommunityLinkGroups', 'beforeCommunityMenuItems']
array_keys($menu['mainMenuItems']); // ['all_feeds', 'spaces', 'all_courses', ...]
```

The method merges the saved menu settings with the system links: feed, spaces, courses, members and leaderboard. In the default `'view'` context, it removes the links the current user may not see and applies the `fluent_community/menu_groups` filter. Any other context returns every item without the filter. To change the menu, see [Menu Customization](/guides/menu-customization).

### `getMobileMenuItems($context = 'headless')`

Returns the items of the portal's mobile bottom bar:

```php
$items = Helper::getMobileMenuItems();

wp_list_pluck($items, 'title'); // ['Feed', 'Spaces', 'Profile']
```

The list holds the feed and spaces links when they are in the main menu. It ends with a Profile link for a user with a community profile, or a Login link for a guest. Other plugins add items through the `fluent_community/mobile_menu` filter. It receives the items, the current `XProfile` (or `null`) and `$context`.

### `updateFeedLinks($links)`

Saves the feed links and replaces the stored list:

```php
Helper::updateFeedLinks($links);
```

The method stores `$links` as given. Sanitize every value first.

## Settings and Security

### `encryptDecrypt($value, $type = 'e')`

Encrypts a value with `'e'` or decrypts it with `'d'`, using AES-256-CTR. Pro's cloud storage settings store their access keys this way:

```php
$stored = Helper::encryptDecrypt('my-api-secret');    // a base64 string
$secret = Helper::encryptDecrypt($stored, 'd');       // 'my-api-secret'
Helper::encryptDecrypt('not-encrypted', 'd');         // false
```

The key comes from the `FLUENT_COM__ENCRYPT_KEY` constant (with `__` before `ENCRYPT`), or else `LOGGED_IN_KEY`. The salt comes from `FLUENT_COM_ENCRYPT_SALT`, or else `LOGGED_IN_SALT`. If you change these constants, the stored values can no longer be decrypted.

::: warning Values are stored as plain text without OpenSSL
When the OpenSSL extension is missing, the method returns `$value` unchanged for both `'e'` and `'d'`. An empty value is also returned unchanged.
:::

Decrypting a value that was not encrypted returns `false`. A malformed value can also raise a PHP warning from `openssl_decrypt()`.

### `getIp($anonymize = false)`

Returns the visitor's IP address:

```php
$ip = Helper::getIp(); // '203.0.113.42'
```

The method trusts `CF-Connecting-IP` only when the request comes from a Cloudflare address. It trusts the last `X-Forwarded-For` hop only when the request comes from a trusted proxy. The `fluent_community/trusted_proxies` filter sets the proxy list (default `['127.0.0.1']`), and the `fluent_auth/user_ip` filter can change the final address. In WP-CLI, where there is no `REMOTE_ADDR`, it returns `'127.0.0.1'`.

::: warning `$anonymize` is unreliable
The method keeps the full address for the rest of the request and returns it before it applies `$anonymize`. After the first call, `getIp(true)` returns the full address. To store an anonymized address, call `wp_privacy_anonymize_ip(Helper::getIp())`.
:::

### `isFeatureEnabled($feature)`

Returns whether a feature is turned on in the **Advanced Features & Addons** settings:

```php
Helper::isFeatureEnabled('course_module');    // true
Helper::isFeatureEnabled('followers_module'); // false
```

The method returns `true` only when the stored value is `'yes'`. Feature keys include `leader_board_module`, `course_module`, `emoji_module`, `invitation` and `user_badge` (on by default), and `giphy_module`, `cloud_storage`, `content_moderation`, `followers_module`, `custom_profile_fields` and `pwa_module` (off by default). Some features need Pro to have any effect. An unknown key returns `false`.
