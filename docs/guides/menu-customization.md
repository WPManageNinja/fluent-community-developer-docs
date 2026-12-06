---
title: Menu Customization
description: Add links to the FluentCommunity portal header, a space's tab bar and member profiles from code.
outline: [2, 3]
---

# Menu Customization

## Introduction

FluentCommunity has three code hooks for adding links to the portal's navigation:

- [`fluent_community/before_header_menu_items`](/hooks/actions/rendering#fluent-community-before-header-menu-items) prints items in the header's right-hand menu.
- [`fluent_community/space_header_links`](/hooks/filters/rendering#fluent-community-space-header-links) adds tabs to a space's tab bar.
- [`fluent_community/profile_view_data`](/hooks/filters/members#fluent-community-profile-view-data) adds buttons and tabs to member profiles.

For example, a community runs a help center on another site. A "Help" icon in the header links to it, each space gets a "Playbook" tab for its members, and each profile gets a "Book a Call" button. This page builds those three links. Put the code in a small plugin or a must-use plugin.

You may not need code at all. Admins can add custom links to the main menu and sidebar in **Settings > Menu Settings**, and to a space's tab bar in the space's **Settings > Menu** tab. Use the hooks when the link depends on code: a user's data, an outside service or a rule you cannot set in a form.

## Adding a Header Item

The header's right-hand menu holds the notification bell and the account menu. `fluent_community/before_header_menu_items` fires between them, and you print one `<li>` per item:

```php
add_action('fluent_community/before_header_menu_items', function ($auth, $context) {
    if (!$auth) {
        return;
    }
    ?>
    <li class="top_menu_item fcom_icon_link">
        <a href="<?php echo esc_url('https://help.example.com/'); ?>" target="_blank" rel="noopener">
            <span><?php echo esc_html__('Help', 'my-addon'); ?></span>
        </a>
    </li>
    <?php
}, 10, 2);
```

`$auth` is the current member's profile (an `XProfile`), or `null` for a visitor who is not logged in. The example shows the link to logged-in members only.

`$context` says where the header is drawn:

- `headless`: in the portal itself.
- `wp`: in a WordPress page that uses a FluentCommunity frame template (see [Theme Compatibility](/guides/theme-compatibility)).
- `block_editor`: in the block editor preview.

The header is printed by PHP once per page load. The portal does not redraw it when a member moves between pages, so the item cannot depend on the current portal page.

## Adding a Space Tab

`fluent_community/space_header_links` receives the space's tabs and the space. Append an item with a `title` and a `url`:

```php
add_filter('fluent_community/space_header_links', function ($links, $space) {
    if (!$space->isActiveMember(get_current_user_id())) {
        return $links;
    }

    $links[] = [
        'slug'        => 'my_addon_playbook',
        'title'       => __('Playbook', 'my-addon'),
        'url'         => 'https://help.example.com/playbook/' . rawurlencode($space->slug),
        'is_external' => true,
    ];

    return $links;
}, 10, 2);
```

Return the array you received with your item added. Built-in tabs and Pro tabs (Documents, Media, space pages) arrive in the same array. The example adds the tab only for active members of the space; `isActiveMember()` does not count a pending join request.

FluentCommunity rebuilds each item from these keys and drops any other key:

| Key | Description |
| --- | --- |
| `slug` | A stable ID for the tab. The space's menu settings use it to save the tab's position and label. Without it, FluentCommunity derives one from the route, the URL or the title, so changing those loses the saved position. |
| `title` | The tab label, shown as plain text. |
| `url` | A link. The portal opens only `http:`, `https:`, `mailto:`, `tel:`, a path starting with `/` or `#`. Any other URL becomes `#`. |
| `route` | Instead of `url`: a portal route, such as `['name' => 'space_feeds']`. Use it only for a route that exists in the portal. |
| `is_external` | `true` opens the link in a new tab. |
| `css_class` | A class for the link. |
| `emoji`, `icon_image` | An icon before the label: an emoji, or an image URL. |

A new tab appears at the end of the bar. A space admin can then move, rename or hide it in the space's **Settings > Menu** tab, like any built-in tab. The filter also runs for courses, but course pages do not show this tab bar.

## Adding Profile Buttons and Tabs

`fluent_community/profile_view_data` filters the whole profile response. It receives the profile array, the member's `XProfile` and whether the viewer is a community admin. Buttons go in `profile_nav_actions`:

```php
add_filter('fluent_community/profile_view_data', function ($profile, $xprofile, $isAdmin) {
    $profile['profile_nav_actions'][] = [
        'title'       => __('Book a Call', 'my-addon'),
        'url'         => esc_url_raw('https://calendar.example.com/' . rawurlencode($xprofile->username)),
        'css_class'   => 'my-addon-book-call',
        'is_external' => true,
    ];

    return $profile;
}, 10, 3);
```

FluentCommunity starts `profile_nav_actions` as an empty array and shows the buttons to everyone who can view the profile. Append to it, so you keep items from other plugins.

Each button accepts `title`, `url`, `css_class`, `is_external` and `svg_icon`. The portal uses `url` as the link as it is, so pass it through `esc_url_raw()`.

::: warning `svg_icon` is raw HTML
The portal inserts `svg_icon` into the page as HTML. Set it only to fixed SVG markup from your own code, never to text a user can change.
:::

The tabs under the profile cover (About, Posts, Spaces and others) are in `profile_navs`. They take the same keys, plus `route` and `wrapper_class` (a class for the tab's `<li>`). A tab with a `url` and no `route` is a normal link. A tab with a `route` shows only if that route exists in the portal, which Pro modules such as Certificates add.

## Debugging

If a header item does not appear, view the page source and search for its text. If it is missing, check that the callback runs: the `$auth` check hides it from visitors who are not logged in.

If a space tab does not appear:

1. Open the space's **Settings > Menu** tab. A hidden tab is still listed there.
2. Check the space response in the browser's network panel. Your tab should be in `header_links`.
3. Check the `url`. A URL with another scheme becomes `#`.

If a profile button does not appear, open the profile request in the network panel and look for your item in `profile.profile_nav_actions`.
