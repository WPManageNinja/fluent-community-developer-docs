---
title: Theme Compatibility
description: How the FluentCommunity portal, auth screens and frame templates are rendered, whether your theme's head and footer run there, and which hooks fire on each.
outline: [2, 3]
---

# Theme Compatibility

## Introduction

FluentCommunity draws the portal with its own full-page HTML template, not with your theme's templates. By default the portal does not run `wp_head()` or `wp_footer()` either, so CSS, scripts and tags that your theme or other plugins add there do not reach it.

For example, you add an analytics script with a plugin that prints it in `wp_footer()`. It works on your blog but not in the portal. This page shows where the portal does print your code, and how to bring a theme's head and footer back.

FluentCommunity renders three kinds of page, each with its own hooks:

| Page | Template | Runs `wp_head()` and `wp_footer()` |
| --- | --- | --- |
| The portal (`/portal` and everything under it) | `app/Views/portal_page.php` | No, by default |
| Login, sign-up, password reset and invitation screens | `app/Views/headless_page.php` | Yes |
| A WordPress page that uses a FluentCommunity frame template | Your theme, inside the portal frame | Yes |

A callback on another page's hooks never fires, so pick the hooks for the page you need. Put the code from this page in a small plugin or a must-use plugin.

## Portal Pages

`portal_page.php` fires these actions, in order:

| Action | Where it prints |
| --- | --- |
| [`fluent_community/portal_head_meta`](/hooks/actions/rendering#fluent-community-portal-head-meta) | In `<head>`, after the portal's meta tags. Only while `wp_head()` is off (see below). |
| [`fluent_community/portal_head`](/hooks/actions/rendering#fluent-community-portal-head) | At the end of `<head>` |
| [`fluent_community/portal_html`](/hooks/actions/rendering#fluent-community-portal-html) | Inside the app container. FluentCommunity draws the portal here. |
| [`fluent_community/before_js_loaded`](/hooks/actions/rendering#fluent-community-before-js-loaded) | After the app container, before the portal's scripts |
| [`fluent_community/portal_footer`](/hooks/actions/rendering#fluent-community-portal-footer) | Before `</body>` |

For example, to load an analytics script on every portal page:

```php
add_action('fluent_community/portal_footer', function () {
    ?>
    <script defer src="https://analytics.example.com/script.js" data-site="community"></script>
    <?php
});
```

To change the portal's colors or layout, add CSS in `portal_head`. The header bar's wrapper class is `fcom_top_menu`:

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

The portal is a single-page app. These actions print once, when the first portal page loads. Moving between portal pages does not load the HTML again.

## Running wp_head() and wp_footer() in the Portal

The [`fluent_community/portal_page_headless`](/hooks/filters/rendering#fluent-community-portal-page-headless) filter decides whether `portal_page.php` calls `wp_head()` and `wp_footer()`. FluentCommunity returns `true` (headless) by default. Return `false` to run them:

```php
add_filter('fluent_community/portal_page_headless', '__return_false', 20);
```

Use a priority above 10. FluentCommunity adds its own `__return_true` at priority 10, so at the same priority the result depends on which plugin loads first.

With `false`, the portal changes in these ways:

- Every style and script that your theme and plugins enqueue loads in the portal. Check the portal's look afterwards.
- The portal's own styles load through `wp_enqueue_style()`, without the default portal theme stylesheet.
- `fluent_community/portal_head_meta` no longer fires. FluentCommunity prints the portal's description, canonical and Open Graph tags inside `wp_head()` instead, or passes them to Yoast, Rank Math or SEOPress when one is active.

The filter does not switch templates: the portal still uses `portal_page.php`.

## Auth Screens

The login, sign-up, password reset and invitation screens use `headless_page.php`. They run `wp_head()` and `wp_footer()`, and they fire their own actions:

| Action | Where it prints |
| --- | --- |
| [`fluent_community/headless/head_early`](/hooks/actions/rendering#fluent-community-headless-head-early) | In `<head>`, before FluentCommunity's stylesheets |
| [`fluent_community/headless/head`](/hooks/actions/rendering#fluent-community-headless-head) | At the end of `<head>` |
| [`fluent_community/headless/content`](/hooks/actions/rendering#fluent-community-headless-content) | In the page body. The auth form is drawn here. |
| [`fluent_community/headless/before_js_loaded`](/hooks/actions/rendering#fluent-community-headless-before-js-loaded) | Before the screen's scripts |
| [`fluent_community/headless/footer`](/hooks/actions/rendering#fluent-community-headless-footer) | After `wp_footer()`, before `</body>` |

Each action receives a `$scope` argument. The auth screens always pass `user_registration`, so you do not need to check it. For example, to add a stylesheet to every auth screen:

```php
add_action('fluent_community/headless/head', function ($scope) {
    ?>
    <link rel="stylesheet" href="<?php echo esc_url(plugins_url('auth.css', __FILE__)); ?>">
    <?php
}, 10, 1);
```

FluentCommunity already prints `noindex` and a canonical link on these screens, so do not add your own robots tag.

## WordPress Pages in the Portal Frame

To show a normal WordPress page with the portal's header and sidebar around it, assign it a FluentCommunity template in the page editor:

- In a classic theme: **FluentCommunity Frame** or **FluentCommunity Full Width Frame**.
- In a block theme: **FluentCommunity Page Template**.

These pages are drawn by your theme. `wp_head()` and `wp_footer()` run, and the portal actions above do not fire. FluentCommunity prints the header and sidebar with [`fluent_community/portal_header`](/hooks/actions/rendering#fluent-community-portal-header), whose context is `wp`. In a classic theme, the frame templates also fire [`fluent_community/template_header`](/hooks/actions/rendering#fluent-community-template-header) at the end of `<head>` and [`fluent_community/template_footer`](/hooks/actions/rendering#fluent-community-template-footer) after `wp_footer()`.

## Debugging

If your code does not show up:

1. Open the page source with "View Page Source", not the browser's element inspector.
2. Search for your tag. If it is missing, check that you used the hooks for that kind of page.
3. If you hooked `wp_head` or `wp_footer` on a portal page, check the `fluent_community/portal_page_headless` filter. It must return `false` for those to run.

The generated reference lists every hook on this page with its parameters: [Rendering & Theming actions](/hooks/actions/rendering) and [Rendering & Theming filters](/hooks/filters/rendering).
