---
title: Helpers
description: Overview of FluentCommunity's static Helper class, which add-ons can call for portal URLs, access checks, space membership, media and formatting.
---

# Helpers

FluentCommunity keeps its shared helper methods in one static class, `FluentCommunity\App\Services\Helper`. The plugin calls these methods for portal URLs, access checks, space membership, media lookup and formatting. Your add-on can call the same methods instead of reading options and tables itself.

For example, to link a member to the "Product Feedback" space, build the URL with `Helper::baseUrl()`. It follows the portal slug and routing mode the site uses:

```php
use FluentCommunity\App\Services\Helper;

$url = Helper::baseUrl('space/product-feedback/home'); // 'https://example.com/portal/space/product-feedback/home'
```

## Helper vs. Utility

FluentCommunity has a second static class, `FluentCommunity\App\Functions\Utility`. Each class has its own job:

- `Helper` works with the portal, users, spaces and media: URLs, access checks, membership and formatting.
- `Utility` reads and writes FluentCommunity's stored options and settings, and gives you the extender API (`Utility::extender()`, see [Meta Settings API](/guides/meta-settings-api)).

Older docs mixed the two classes. The methods in the reference belong to `Helper`.

## Method Groups

The [Helper Class Reference](/helpers/helper-class) lists the methods by job:

| Group | Methods |
| --- | --- |
| [Portal URLs and Routing](/helpers/helper-class#portal-urls-and-routing) | `authUrl()`, `baseUrl()`, `getPortalRequestPath()`, `getPortalRouteType()`, `getPortalSlug()`, `isHeadless()`, `restUrl()` |
| [Users and Access](/helpers/helper-class#users-and-access) | `canAccessPortal()`, `getCurrentProfile()`, `getCurrentUser()`, `getUser()`, `isModerator()`, `isSiteAdmin()`, `isSuperAdmin()` |
| [Spaces and Membership](/helpers/helper-class#spaces-and-membership) | `addToSpace()`, `getSpaceMeta()`, `getUserSpaceIds()`, `getUserSpaces()`, `isUserInSpace()`, `removeFromSpace()`, `updateSpaceMeta()` |
| [Media](/helpers/helper-class#media) | `getMediaFromUrl()`, `getMediaItemsFromUrl()`, `removeMediaByUrl()` |
| [Content and Formatting](/helpers/helper-class#content-and-formatting) | `convertPhpDateToDayJSFormay()`, `getDateFormatter()`, `getHumanExcerpt()`, `getTimeFormatter()`, `htmlToMd()` |
| [Menus and Navigation](/helpers/helper-class#menus-and-navigation) | `getFeedLinks()`, `getMenuItemsGroup()`, `getMobileMenuItems()`, `updateFeedLinks()` |
| [Settings and Security](/helpers/helper-class#settings-and-security) | `encryptDecrypt()`, `getIp()`, `isFeatureEnabled()` |

The class has more public methods than the reference lists. The others serve the plugin's own screens and are not documented for add-ons.
