---
title: Content Blocks and Shortcode
description: Show community posts, spaces and courses on any WordPress page with the content blocks or the [fluent_community] shortcode, and extend them with filters.
outline: [2, 3]
---

# Content Blocks and Shortcode

## Introduction

FluentCommunity ships five Gutenberg blocks that show community content on normal WordPress pages and posts: Community Posts, Community Spaces, Course Catalog, Course Outline and Course Card. They render in PHP from `Modules/ContentBlocks/`, so the page loads no Vue app and no REST calls. One shortcode, `[fluent_community]`, renders the same blocks in page builders that do not run Gutenberg.

For example, a course sales page can show the "Onboarding 101" card with its prices, its lesson outline, and the latest posts from the "Product Feedback" space. This page covers the shortcode parameters, who each block renders for, and the filters an add-on or theme can use. Put PHP examples in your add-on's main plugin file.

## Blocks vs. Shortcode

The block and the shortcode are two ways to place the same thing. The shortcode turns its parameters into block attributes and renders the block with `render_block()`, so the output, the access rules and the styles are identical:

```text
Block editor:   Community Posts block, Layout "Numbered list", Sort by "Popular"
Page builder:   [fluent_community show="posts" layout="numbered" sort="popular"]
```

Each block's settings sidebar has a **Shortcode** panel that writes the shortcode for its current settings. Colors and spacing from the block's Styles tab are not shortcode parameters; set those in the page builder.

## Using the Shortcode

Add the shortcode to any shortcode field, or print it from a template with `do_shortcode()`:

```php
echo do_shortcode('[fluent_community show="courses" count="3"]');
```

`show` picks the block: `posts`, `spaces`, `courses`, `course_outline` or `course_card`. It defaults to `posts`. Every other parameter is a block setting, written in snake case (`show_image`) or by a short name (`sort`, `spaces`). Parameters a block does not have are ignored.

### How Values Are Read

The shortcode checks each value against the block's `block.json` schema. A value that does not fit is dropped, and the block's default applies. For example, `count="many"` and `count="2.9"` both fall back to the default count.

- **Yes/no settings** accept `yes`, `true`, `1`, `on` and `no`, `false`, `0`, `off`.
- **Spaces, courses and groups** accept IDs or slugs, comma-separated: `spaces="12,product-feedback"`. The order you give is kept. A number is always read as an ID.
- **Naming spaces, courses, a group or a category** also sets the block's source, so `spaces="product-feedback"` needs no `source="spaces"`.
- **A slug that matches nothing** selects nothing, and the block renders empty. A renamed space never makes the block fall back to all spaces.
- **Quotes and brackets** in text values can be written as `&quot;`, `&#91;` and `&#93;`. The Shortcode panel writes them that way.

If `show` names no registered block, people who can edit the page see a short message and visitors see nothing.

### Parameters for Every Block

These parameters work with every `show` value:

| Parameter | Values | Default |
|---|---|---|
| `audience` | `personal` (or `viewer`), `everyone` (or `guest`) | `personal` |
| `color_mode` | `theme` (or `auto`), `device` (or `system`), `light`, `dark` | `theme` |
| `empty` | Text shown when there is nothing to show | Nothing is shown |
| `class` | Extra CSS classes for the block wrapper | |
| `anchor` | HTML `id` for the block wrapper | |
| `align` | `wide`, `full` | |

### Community Posts

Use `show="posts"`:

| Parameter | Values | Default |
|---|---|---|
| `layout` | `grid`, `feed`, `numbered`, `thumbnails`, `compact`, `top_story` | `grid` |
| `sort` | `newest` (`latest`), `popular`, `most_liked` (`likes`), `activity` (`new_activity`), `unanswered` | `newest` |
| `range` | `all`, `7` (`week`), `30` (`month`). Applies to `popular` and `most_liked` only | `all` |
| `spaces` | Space IDs or slugs | All spaces the audience can see |
| `topic` | Topic slug | Any topic |
| `count` | 1 to 24 | `6` |
| `columns` | 1 to 4, for `grid` | `3` |
| `excerpt_length` | 40 to 400 characters | `140` |
| `show_image`, `show_excerpt`, `show_author`, `show_space`, `show_counts` | yes / no | yes |
| `show_view_all`, `view_all` | Show a "View all posts" button, and its text | no |

### Community Spaces

Use `show="spaces"`:

| Parameter | Values | Default |
|---|---|---|
| `layout` | `cards`, `list`, `grouped` | `cards` |
| `spaces` | Space IDs or slugs | All listed spaces |
| `group` | Space group ID or slug | |
| `sort` | `default`, `alphabetical`, `latest`, `oldest` | `default` (the community's own order) |
| `count` | 1 to 48 | `12` |
| `columns` | 1 to 4, for `cards` | `3` |
| `show_cover`, `show_description`, `show_members`, `show_privacy`, `show_button` | yes / no | yes |

### Course Catalog

Use `show="courses"`:

| Parameter | Values | Default |
|---|---|---|
| `layout` | `grid`, `list`, `carousel` | `grid` |
| `courses` | Course IDs or slugs | All listed courses |
| `category` | Course category slug | |
| `sort` | `default`, `alphabetical`, `latest`, `oldest` | `default` |
| `count` | 1 to 48 | `6` |
| `columns` | 1 to 4, for `grid` | `3` |
| `show_category`, `show_instructor`, `show_lessons`, `show_price`, `show_rating` | yes / no | yes |
| `show_students`, `show_excerpt` | yes / no | no |

### Course Outline and Course Card

Use `show="course_outline"` or `show="course_card"` with `course` set to a course ID or slug:

```text
[fluent_community show="course_card" course="onboarding-101" button="Join Onboarding 101"]
[fluent_community show="course_outline" course="onboarding-101" layout="timeline"]
```

The outline takes `layout` (`accordion`, `timeline`, `list`), `open` (`first`, `all`, `none`), `button`, and yes/no `show_duration`, `show_lesson_type`, `show_lock_state`, `show_totals`, `show_button`. The card takes `layout` (`card`, `compact`), `button`, and yes/no `show_cover`, `show_description`, `show_stats`, `show_rating`, `show_prices`, `show_preview_button`.

## Who the Block Renders For

By default a block renders for the logged-in member (`audience="personal"`). Members see what their access allows: posts from their private spaces, their secret courses, "Continue course" on courses they are enrolled in. A logged-out visitor sees what a logged-out visitor sees in the portal.

With `audience="everyone"`, the block shows the logged-out view to every visitor, also when a member or an admin is logged in. Use it on pages that a full-page cache serves to logged-in members.

::: warning
A cache that serves one copy of a page to all logged-in members would show one member's personal block to others. Exclude those pages from the cache, or set the block to `everyone`.
:::

The blocks follow the portal's rules in both modes. They never show a secret space or course to someone who is not a member, unpublished content, or a lesson link the audience cannot open. When the community is not public, a logged-out visitor sees nothing, or the block's `empty` text.

## Turning the Blocks Off

The blocks and the shortcode are on by default. Return `false` from [`fluent_community/use_content_blocks`](/hooks/filters/miscellaneous#fluent-community-use-content-blocks) to skip both:

```php
add_filter('fluent_community/use_content_blocks', '__return_false');
```

The filter runs when the plugin loads its modules on `plugins_loaded`, so put this in a plugin or a must-use plugin. A theme's `functions.php` loads too late.

## Adding Course Ratings

The Course Catalog and Course Card blocks show a rating when a handler for [`fluent_community/content_blocks/course_ratings`](/hooks/filters/courses#fluent-community-content-blocks-course-ratings) supplies one. FluentCommunity Pro <span class="pro-badge">PRO</span> answers it from its course reviews. An add-on with its own reviews can answer it too.

The filter runs once per block render with all its courses. Return `[ course id => [ 'average' => float, 'count' => int ] ]`, and read the data for all courses in one query:

```php
use FluentCommunity\App\Models\Meta;

add_filter('fluent_community/content_blocks/course_ratings', function ($ratings, $courses) {
    $ids = array_map(function ($course) {
        return (int) $course->id;
    }, $courses);

    $rows = Meta::where('object_type', 'space')
        ->whereIn('object_id', $ids)
        ->where('meta_key', 'my_addon_rating_summary')
        ->get();

    foreach ($rows as $row) {
        $summary = $row->value;
        if (is_array($summary) && !empty($summary['count'])) {
            $ratings[(int) $row->object_id] = [
                'average' => (float) $summary['average'],
                'count'   => (int) $summary['count'],
            ];
        }
    }

    return $ratings;
}, 10, 2);
```

Courses missing from the array show no rating. FluentCommunity drops entries with a count of 0, clamps the average to 0–5, and escapes the output.

## Matching Your Theme's Dark Mode

A block's Dark mode setting defaults to **Theme**. The block then uses the community's dark color scheme while a dark-mode selector matches the page's `html` element or an ancestor of the block. The defaults include `.dark` and `[data-theme="dark"]`. Add the selector your theme uses with [`fluent_community/content_blocks/dark_mode_selectors`](/hooks/filters/miscellaneous#fluent-community-content-blocks-dark-mode-selectors):

```php
add_filter('fluent_community/content_blocks/dark_mode_selectors', function ($selectors) {
    $selectors[] = 'body.my-theme-dark';

    return $selectors;
});
```

Pass one simple selector per entry. Entries containing `{`, `}` or `;` are dropped.

## Changing the Look

The blocks take their colors from the community's color scheme and their fonts from the theme. Every color, the corner radius and the card gap are CSS custom properties on `.fcom-cb`, so a theme can change them without overriding the block's rules:

```css
.fcom-cb {
    --fcom-cb-accent: #0a7d55;
    --fcom-cb-radius: 4px;
    --fcom-cb-gap: 24px;
}
```

The other properties are `--fcom-cb-bg`, `--fcom-cb-soft`, `--fcom-cb-text`, `--fcom-cb-muted`, `--fcom-cb-border`, `--fcom-cb-accent-text` and `--fcom-cb-link`. The stylesheet loads only on pages that render a block, and the blocks add no JavaScript to the page.

## Filtering the Posts Block's Query

When the Community Posts block renders for the logged-in member, it fires [`fluent_community/feeds_query`](/hooks/actions/feeds#fluent-community-feeds-query), the same action as the portal feed. Pro uses it to hide authors the member blocked. In the block, the request array is empty and `$queryArgs` holds only `is_main_query => true`. A block set to `everyone` does not fire it, because that render must look the same for all visitors.

## Debugging

In the block editor, an empty block shows why it is empty: for example, the community is not public, or the chosen content is private. On the page, it shows nothing, or its `empty` text.

To check a shortcode outside the page, render it with WP-CLI:

```bash
wp eval 'echo do_shortcode("[fluent_community show=\"courses\" audience=\"everyone\" count=\"2\"]");'
```

An empty result for `audience="everyone"` usually means the community is not public, or the courses or spaces you named are private, secret or unpublished.
