---
title: "Emails Filters"
description: "Emails filter hooks for FluentCommunity."
---

# Emails Filters

31 unique filter hooks currently map to this category, across 33 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/announcement_email/hold`](#fluent-community-announcement-email-hold) | Core | 1 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:438` |
| [`fluent_community/announcement_email/recipients_query`](#fluent-community-announcement-email-recipients-query) | Core | 1 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:458` |
| [`fluent_community/comment_email_subject`](#fluent-community-comment-email-subject) | Core | 1 | `fluent-community/app/Services/Emails/Types/CommentEmail.php:152` |
| [`fluent_community/comment_notification/email_sections`](#fluent-community-comment-notification-email-sections) | Core | 1 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:367` |
| [`fluent_community/course_smart_codes`](#fluent-community-course-smart-codes) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/ProHelper.php:292` |
| [`fluent_community/default_course_email_notification`](#fluent-community-default-course-email-notification) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/ProHelper.php:304` |
| [`fluent_community/default_lesson_email_notification`](#fluent-community-default-lesson-email-notification) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/ProHelper.php:326` |
| [`fluent_community/digest_email_body`](#fluent-community-digest-email-body) | Core | 1 | `fluent-community/app/Services/Libs/DailyDigest.php:102` |
| [`fluent_community/digest_email_subject`](#fluent-community-digest-email-subject) | Core | 1 | `fluent-community/app/Services/Libs/DailyDigest.php:135` |
| [`fluent_community/digest_notification/email_sections`](#fluent-community-digest-notification-email-sections) | Core | 1 | `fluent-community/app/Services/Libs/DailyDigest.php:89` |
| [`fluent_community/email_notification_settings`](#fluent-community-email-notification-settings) | Core | 1 | `fluent-community/app/Functions/Utility.php:652` |
| [`fluent_community/email_settings_api_response`](#fluent-community-email-settings-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/AdminController.php:269` |
| [`fluent_community/emails/post_attachment_html`](#fluent-community-emails-post-attachment-html) | Core | 1 | `fluent-community/app/Services/Emails/Content/PostContent.php:378` |
| [`fluent_community/emails/post_call_to_action`](#fluent-community-emails-post-call-to-action) | Core | 1 | `fluent-community/app/Services/Emails/Content/PostContent.php:201` |
| [`fluent_community/emails/post_preheader`](#fluent-community-emails-post-preheader) | Core | 1 | `fluent-community/app/Services/Emails/Types/PostEmail.php:145` |
| [`fluent_community/emails/post_title`](#fluent-community-emails-post-title) | Core | 1 | `fluent-community/app/Services/Emails/Content/PostContent.php:105` |
| [`fluent_community/emails/registry`](#fluent-community-emails-registry) | Core | 1 | `fluent-community/app/Services/Emails/EmailRegistry.php:84` |
| [`fluent_community/emails/render`](#fluent-community-emails-render) | Core | 1 | `fluent-community/app/Services/Emails/BaseEmail.php:109` |
| [`fluent_community/emails/sections`](#fluent-community-emails-sections) | Core | 1 | `fluent-community/app/Services/Emails/BaseEmail.php:138` |
| [`fluent_community/emails/theme`](#fluent-community-emails-theme) | Core | 1 | `fluent-community/app/Services/Emails/EmailTheme.php:42` |
| [`fluent_community/lesson_smart_codes`](#fluent-community-lesson-smart-codes) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/ProHelper.php:313` |
| [`fluent_community/new_feed_everybody_notification/email_sections`](#fluent-community-new-feed-everybody-notification-email-sections) | Core | 1 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:500` |
| [`fluent_community/new_feed_notification/email_sections`](#fluent-community-new-feed-notification-email-sections) | Core | 1 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:198` |
| [`fluent_community/post_email_subject`](#fluent-community-post-email-subject) | Core | 1 | `fluent-community/app/Services/Emails/Types/PostEmail.php:124` |
| [`fluent_community/pro/use_email_layout`](#fluent-community-pro-use-email-layout) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/ProHelper.php:457` |
| [`fluent_community/smartcode_fallback`](#fluent-community-smartcode-fallback) | Core | 3 | `fluent-community/app/Services/SmartCodeParser.php:277` |
| [`fluent_community/smartcode_group_callback_{dataKey}`](#fluent-community-smartcode-group-callback-dataKey) | Core | 1 | `fluent-community/app/Services/SmartCodeParser.php:333` |
| [`fluent_community/smartcode/site_keys`](#fluent-community-smartcode-site-keys) | Core | 1 | `fluent-community/app/Services/SmartCodeParser.php:425` |
| [`fluent_community/smartcode/user_fields`](#fluent-community-smartcode-user-fields) | Core | 1 | `fluent-community/app/Services/SmartCodeParser.php:474` |
| [`fluent_community/smartcode/user_meta_keys`](#fluent-community-smartcode-user-meta-keys) | Core | 1 | `fluent-community/app/Services/SmartCodeParser.php:514` |
| [`fluent_community/verified_email_senders`](#fluent-community-verified-email-senders) | Core | 1 | `fluent-community/app/Functions/Utility.php:1910` |

<a id="fluent-community-announcement-email-hold"></a>

## `fluent_community/announcement_email/hold`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Return true to stop an announcement email run before any recipient is queried.

It runs inside the background job that mails an announcement, after the post and its in-app notification have been confirmed and before the recipient query. Holding makes the job finish quietly: nothing is sent and, importantly, nothing is rescheduled. There is no automatic retry and no per-recipient record of who was already mailed, so a hold with no plan to resume drops the announcement for good.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$hold` | `bool` | Whether to stop the run. False by default. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The announcement post. |
| 3 | `$lastSendUserId` | `int` | The last member mailed in the previous batch, 0 on the first batch. |

**Return:** `bool` — tested for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:438` | `false` (bool)<br>`$feed` (Feed)<br>`(int) $lastSendUserId` (int) |

### Example

```php
add_filter('fluent_community/announcement_email/hold', function ($hold, $feed, $lastSendUserId) {
    return $hold;
}, 10, 3);
```

**Related:** [`fluent_community/announcement_email/recipients_query`](#fluent-community-announcement-email-recipients-query)

<a id="fluent-community-announcement-email-recipients-query"></a>

## `fluent_community/announcement_email/recipients_query`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Narrows who receives an announcement email.

The query arrives already carrying the rules that make an announcement safe to send: the member belongs to the announcement's space and is active in it, their community profile is active, and they have not opted out of announcement emails unless they opted back in for this space. Those clauses are the access control. Narrow the query with further conditions and return it; a listener that clears the conditions, or hands back a fresh query, mails a private space's announcement to every WordPress user on the site — and each message carries sign-in links built for its recipient.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$recipients` | `\FluentCommunity\Framework\Database\Orm\Builder` | The recipient query. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The announcement post. |

**Return:** `\FluentCommunity\Framework\Database\Orm\Builder` — the query is used directly, so it must be returned.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:458` | `$recipients` (mixed)<br>`$feed` (Feed) |

### Example

```php
add_filter('fluent_community/announcement_email/recipients_query', function ($recipients, $feed) {
    return $recipients;
}, 10, 2);
```

**Related:** [`fluent_community/announcement_email/hold`](#fluent-community-announcement-email-hold)

<a id="fluent-community-comment-email-subject"></a>

## `fluent_community/comment_email_subject`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets the subject of a comment or reply email.

The `role` says why the member gets the email: `post_author`, `parent_author`, `mentioned` or `thread`. The subject is reduced to one plain line afterwards. The filter runs once per recipient.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$subject` | `string` | — |
| 2 | `$comment` | `Comment` | — |
| 3 | `$recipient` | `User` | — |
| 4 | `$role` | `string` | post_author, parent_author, mentioned or thread |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/Types/CommentEmail.php:152` | `$subject` (mixed)<br>`$this->comment` (Comment)<br>`$this->recipient` (mixed)<br>`$this->role` (mixed) |

### Example

```php
add_filter('fluent_community/comment_email_subject', function ($subject, $comment, $recipient, $role) {
    return $subject;
}, 10, 4);
```

**Related:** [`fluent_community/post_email_subject`](#fluent-community-post-email-subject)

<a id="fluent-community-comment-notification-email-sections"></a>

## `fluent_community/comment_notification/email_sections`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters extra HTML injected into the "new comment" notification email.

Same marker mechanism as the post notifications, but the third argument is the comment rather than the post — reach the post through `$comment->post` if you need it. Applied once per recipient inside the batched send loop.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$sections` | `array` | `before_content` and `after_content`, both empty strings by default. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The recipient. |
| 3 | `$comment` | `\FluentCommunity\App\Models\Comment` | The comment being announced. |

**Return:** `array` — only `before_content` and `after_content` are read.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:367` | `[ 'before_content' => '', 'after_content' => '', ]` (array)<br>`$user` (User)<br>`$comment` (Comment) |

### Example

```php
add_filter('fluent_community/comment_notification/email_sections', function ($sections, $user, $comment) {
    return $sections;
}, 10, 3);
```

**Related:** [`fluent_community/new_feed_notification/email_sections`](#fluent-community-new-feed-notification-email-sections)

<a id="fluent-community-course-smart-codes"></a>

## `fluent_community/course_smart_codes`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the smart codes available in course drip notification emails.

A map of placeholder token to human label, used to populate the editor's insert menu. Registering a token here only advertises it — the replacement itself has to be wired separately, so an unresolved token will render literally in the email.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$smartCodes` | `array` | Map of "{​{token}​}" => label. |

**Return:** The smart code map.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/ProHelper.php:292` | `array (6 keys: {&#8203;{section.title}&#8203;}, {&#8203;{section.url}&#8203;}, {&#8203;{course.title}&#8203;}, …)` (array) |

### Example

```php
add_filter('fluent_community/course_smart_codes', function ($smartCodes) {
    return $smartCodes;
}, 10, 1);
```

**Related:** [`fluent_community/default_course_email_notification`](#fluent-community-default-course-email-notification)

<a id="fluent-community-default-course-email-notification"></a>

## `fluent_community/default_course_email_notification`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the default subject and body used for course drip notification emails.

Supplies the starting template for a section that has no saved notification of its own; a section with its own saved copy is unaffected. The default text uses the smart codes from fluent_community/course_smart_codes.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$notification` | `array` | Default template with `subject` and `message` keys. |

**Return:** The default notification array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/ProHelper.php:304` | `array (2 keys: subject, // The redesigned email lists the lessons and links the first one; an older base plugin does not. 'message')` (array) |

### Example

```php
add_filter('fluent_community/default_course_email_notification', function ($notification) {
    return $notification;
}, 10, 1);
```

**Related:** [`fluent_community/course_smart_codes`](#fluent-community-course-smart-codes)

<a id="fluent-community-default-lesson-email-notification"></a>

## `fluent_community/default_lesson_email_notification`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Sets the default subject and message of the lesson unlock email.

The value is an array with `subject` and `message`, and both accept the lesson smart codes. These are defaults: a course that has its own saved text uses that text instead. The shipped message depends on the base plugin. With the shared layout it is one line, because the email itself adds the lesson button and the sign-off. Without the layout it is the longer text that carries the lesson link.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/ProHelper.php:326` | `array (2 keys: subject, // The redesigned email adds the lesson button and sign-off; an older base plugin does not 'message')` (array) |

### Example

```php
add_filter('fluent_community/default_lesson_email_notification', function ($param1) {
    return $param1;
}, 10, 1);
```

**Related:** [`fluent_community/lesson_smart_codes`](#fluent-community-lesson-smart-codes) · [`fluent_community/default_course_email_notification`](#fluent-community-default-course-email-notification)

<a id="fluent-community-digest-email-body"></a>

## `fluent_community/digest_email_body`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the fully composed HTML body of a daily digest email.

The last hook before the digest is handed to the mailer. Logo, footer, the signed notification-preferences URL and the `fluent_community/digest_notification/email_sections` insertions are all already in place, so the placeholder comments those sections replace are gone by now. Per-recipient: it runs once for every member in the digest batch.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$emailBody` | `string` | The complete HTML body. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The recipient. |

**Return:** `string` — the HTML body, sent as-is.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Libs/DailyDigest.php:102` | `$emailBody` (mixed)<br>`$this->user` (User) |

### Example

```php
add_filter('fluent_community/digest_email_body', function ($emailBody, $user) {
    return $emailBody;
}, 10, 2);
```

**Related:** [`fluent_community/digest_email_subject`](#fluent-community-digest-email-subject) · [`fluent_community/digest_notification/email_sections`](#fluent-community-digest-notification-email-sections)

<a id="fluent-community-digest-email-subject"></a>

## `fluent_community/digest_email_subject`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the subject line of a daily digest email.

The default greets the member by name, names the site, and appends a bell glyph with the unread count when there is one. That count is passed as the third argument, so you can rebuild the subject without recounting. Runs once per recipient.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$emailSubject` | `string` | The composed subject line. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The recipient. |
| 3 | `$notificationCount` | `int` | Number of unread notifications included in the digest. |

**Return:** `string` — the subject line.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Libs/DailyDigest.php:135` | `$emailSubject` (mixed)<br>`$this->user` (User)<br>`count($this->getUnreadNotifications())` (mixed) |

### Example

```php
add_filter('fluent_community/digest_email_subject', function ($emailSubject, $user, $notificationCount) {
    return $emailSubject;
}, 10, 3);
```

**Related:** [`fluent_community/digest_email_body`](#fluent-community-digest-email-body)

<a id="fluent-community-digest-notification-email-sections"></a>

## `fluent_community/digest_notification/email_sections`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters extra HTML injected into a member's daily digest email.

The only one of the four section filters with a two-argument signature — there is no single post or comment to pass, since a digest aggregates many. It is applied while composing one recipient's digest, after the logo and footer have been added, and immediately before `fluent_community/digest_email_body` sees the finished HTML.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$sections` | `array` | `before_content` and `after_content`, both empty strings by default. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The digest recipient. |

**Return:** `array` — only `before_content` and `after_content` are read.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Libs/DailyDigest.php:89` | `[ 'before_content' => '', 'after_content' => '', ]` (array)<br>`$this->user` (User) |

### Example

```php
add_filter('fluent_community/digest_notification/email_sections', function ($sections, $user) {
    return $sections;
}, 10, 2);
```

**Related:** [`fluent_community/digest_email_body`](#fluent-community-digest-email-body)

<a id="fluent-community-email-notification-settings"></a>

## `fluent_community/email_notification_settings`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the community's email settings — the sender identity, the footer, the digest schedule and the notification switches.

The array arrives merged over the defaults. If the filter changes the footer, its rendered HTML is rebuilt from the new value. The result is remembered for the rest of the request, so a filter registered after the first read is ignored.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$settings` | `array` | The email settings. |

**Return:** `array` — used as returned, with no key whitelist.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:652` | `$settings` (mixed) |

### Example

```php
add_filter('fluent_community/email_notification_settings', function ($settings) {
    return $settings;
}, 10, 1);
```

**Related:** [`fluent_community/powered_by_text`](/hooks/filters/miscellaneous#fluent-community-powered-by-text)

<a id="fluent-community-email-settings-api-response"></a>

## `fluent_community/email_settings_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the email notification settings screen payload.

When no email logo has been set, the general site logo is added as `global_logo` so the form can preview a fallback — the two are distinct keys and only `logo` is saved. Note that changing the digest day or time through the save endpoint unschedules every pending digest run, so a callback that rewrites those values has a side effect on Action Scheduler.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | A single `email_settings` key. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array` — the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/AdminController.php:269` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

```php
add_filter('fluent_community/email_settings_api_response', function ($data, $requestData) {
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/verified_email_senders`](#fluent-community-verified-email-senders)

<a id="fluent-community-emails-post-attachment-html"></a>

## `fluent_community/emails/post_attachment_html`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Supplies the attachment block of a post email for a post type the core emails do not know.

Core builds this block for a poll, files, an image grid, a video and a link preview. For any other post type the HTML starts empty and this filter is the place to build it. Write email-safe markup: tables and inline styles, and escape your own values. The `$url` is the link to the post.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$html` | `string` | The block for the built-in types, '' for others. |
| 2 | `$feed` | `Feed` | — |
| 3 | `$url` | `string` | Link to the post (a slot each recipient's email fills in). |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/Content/PostContent.php:378` | `$html` (mixed)<br>`$this->feed` (Feed)<br>`$url` (mixed) |

### Example

```php
add_filter('fluent_community/emails/post_attachment_html', function ($html, $feed, $url) {
    return $html;
}, 10, 3);
```

**Related:** [`fluent_community/emails/post_title`](#fluent-community-emails-post-title)

<a id="fluent-community-emails-post-call-to-action"></a>

## `fluent_community/emails/post_call_to_action`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets the label of the main button in a post email.

Return an empty string to keep the built-in label. The label applies to every post email, announcements included, so an add-on post type can say `RSVP` where the built-in text says `View post`. The label is read once per post, not once per recipient.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$label` | `string` | '' to keep the built-in text. |
| 2 | `$feed` | `Feed` | — |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/Content/PostContent.php:201` | `''` (string)<br>`$this->feed` (Feed) |

### Example

```php
add_filter('fluent_community/emails/post_call_to_action', function ($label, $feed) {
    return $label;
}, 10, 2);
```

**Related:** [`fluent_community/emails/post_title`](#fluent-community-emails-post-title) · [`fluent_community/emails/post_attachment_html`](#fluent-community-emails-post-attachment-html)

<a id="fluent-community-emails-post-preheader"></a>

## `fluent_community/emails/post_preheader`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets the preview line an inbox shows after the subject of a post email.

The `role` tells you which email is being built: `space`, `mentioned`, `announcement` or `follower`. An add-on can put the facts that belong in a preview here, for example the date of an event post.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$preheader` | `string` | — |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | — |
| 3 | `$role` | `string` | space, mentioned, announcement or follower |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/Types/PostEmail.php:145` | `$preheader` (mixed)<br>`$this->feed()` (Feed)<br>`$this->role` (mixed) |

### Example

```php
add_filter('fluent_community/emails/post_preheader', function ($preheader, $feed, $role) {
    return $preheader;
}, 10, 3);
```

**Related:** [`fluent_community/post_email_subject`](#fluent-community-post-email-subject)

<a id="fluent-community-emails-post-title"></a>

## `fluent_community/emails/post_title`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets the heading of a post email.

The value starts as the post's own title. A post without a title gets an empty string, and an add-on post type can supply one here: the event emails use this to show the event title. The result is trimmed before the email uses it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$title` | `string` | The post's own title, `''` when it has none. |
| 2 | `$feed` | `Feed` | The post the email is about. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/Content/PostContent.php:105` | `$title` (mixed)<br>`$feed` (Feed) |

### Example

```php
add_filter('fluent_community/emails/post_title', function ($title, $feed) {
    return $title;
}, 10, 2);
```

**Related:** [`fluent_community/emails/post_call_to_action`](#fluent-community-emails-post-call-to-action) · [`fluent_community/emails/post_preheader`](#fluent-community-emails-post-preheader)

<a id="fluent-community-emails-registry"></a>

## `fluent_community/emails/registry`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Lists the emails that use the shared layout, so a module can add its own or change one that ships.

Each entry is keyed by its registry key and holds `title` (shown to an administrator), `class` (a `BaseEmail` subclass) and `sections` (the section titles the email can show). Pro adds `follower_post`, `moderation_report`, `quiz_graded` and `certificate` through this filter. The settings screens and the Pro email editor read this list, so an email that is not in it cannot be edited there.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$emails` | `array` | [ key => [ title, class, sections ] ] |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/EmailRegistry.php:84` | `$emails` (mixed) |

### Example

```php
add_filter('fluent_community/emails/registry', function ($emails) {
    return $emails;
}, 10, 1);
```

**Related:** [`fluent_community/emails/render`](#fluent-community-emails-render) · [`fluent_community/emails/sections`](#fluent-community-emails-sections)

<a id="fluent-community-emails-render"></a>

## `fluent_community/emails/render`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Replaces one built-in email with your own subject, HTML and preview text.

The filter runs before the email builds its sections, so it is the cheapest place to take an email over. Return an array with `subject`, `html` and `preview_text` to replace the email. Return `null` to keep the built-in email. An empty `html` cancels the email: nothing is sent. The placeholders the email offers (for example the post link) are replaced in your HTML too, each one escaped as a URL.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$email` | `array&#124;null` | Return [ 'subject', 'html', 'preview_text' ] to replace the email; an empty html sends nothing. Null keeps the built-in email. |
| 2 | `$key` | `string` | Registry key of the email. |
| 3 | `$context` | `array` | Data for the email (e.g. the recipient). |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/BaseEmail.php:109` | `null` (mixed)<br>`$this->key()` (mixed)<br>`$this->context()` (mixed) |

### Example

```php
add_filter('fluent_community/emails/render', function ($email, $key, $context) {
    return $email;
}, 10, 3);
```

**Related:** [`fluent_community/emails/sections`](#fluent-community-emails-sections) · [`fluent_community/emails/registry`](#fluent-community-emails-registry)

<a id="fluent-community-emails-sections"></a>

## `fluent_community/emails/sections`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Adds, removes or reorders the sections of a built-in email.

The sections arrive as `[ key => html ]` in display order, and the order of the array you return is the order in the email. A section whose value is an empty string or is not a string is dropped. If no section is left, the email is not sent. The registry entry for each email lists the section keys it ships with.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$sections` | `array` | [ key => html ] in display order. |
| 2 | `$key` | `string` | Registry key of the email. |
| 3 | `$context` | `array` | Data for the email. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/BaseEmail.php:138` | `$sections` (mixed)<br>`$this->key()` (mixed)<br>`$this->context()` (mixed) |

### Example

```php
add_filter('fluent_community/emails/sections', function ($sections, $key, $context) {
    return $sections;
}, 10, 3);
```

**Related:** [`fluent_community/emails/render`](#fluent-community-emails-render) · [`fluent_community/emails/registry`](#fluent-community-emails-registry)

<a id="fluent-community-emails-theme"></a>

## `fluent_community/emails/theme`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Changes the colours, the font and the spacing of every email built on the shared layout.

The theme is one flat array of literal CSS values: `bg`, `ink`, `muted`, `line`, `card`, `accent`, `accent_ink`, `font`, `radius`, `radius_sm`, `width` and `pad`. The accent colour comes from the portal primary button colour. Every value you return is sanitised against the defaults, so a colour must be a hex value and a size must be `Npx`; `width` is a plain number. An unknown value falls back to its default instead of reaching the email. The theme is built once per request and cached, so the filter runs once however many emails the request sends.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$theme` | `array` | Colour, font and spacing values (literal CSS). |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/EmailTheme.php:42` | `$defaults` (mixed) |

### Example

```php
add_filter('fluent_community/emails/theme', function ($theme) {
    return $theme;
}, 10, 1);
```

**Related:** [`fluent_community/emails/sections`](#fluent-community-emails-sections) · [`fluent_community/emails/render`](#fluent-community-emails-render)

<a id="fluent-community-lesson-smart-codes"></a>

## `fluent_community/lesson_smart_codes`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Lists the smart codes the lesson email editor offers, as code to label.

The shipped codes are `{​{lesson.title}​}`, `{​{lesson.url}​}`, `{​{section.title}​}`, `{​{course.title}​}`, `{​{user.display_name}​}`, `{​{community.name}​}` and `{​{community.name_with_url}​}`. The list drives the editor only. A code you add here is offered to the author, so also parse it where the email text is rendered, or it reaches the member as literal text.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/ProHelper.php:313` | `array (7 keys: {&#8203;{lesson.title}&#8203;}, {&#8203;{lesson.url}&#8203;}, {&#8203;{section.title}&#8203;}, …)` (array) |

### Example

```php
add_filter('fluent_community/lesson_smart_codes', function ($param1) {
    return $param1;
}, 10, 1);
```

**Related:** [`fluent_community/default_lesson_email_notification`](#fluent-community-default-lesson-email-notification) · [`fluent_community/course_smart_codes`](#fluent-community-course-smart-codes)

<a id="fluent-community-new-feed-everybody-notification-email-sections"></a>

## `fluent_community/new_feed_everybody_notification/email_sections`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** The same email-section injection for posts announced to every member with the "everyone" tag.

A separate call site from the space notification with an identical signature, because the two emails are assembled by different routines. A callback that should apply to both has to be attached to both hooks. Same marker substitution and the same per-recipient loop.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$sections` | `array` | `before_content` and `after_content`, both empty strings by default. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The recipient. |
| 3 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post being announced. |

**Return:** `array` — only `before_content` and `after_content` are read.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:500` | `[ 'before_content' => '', 'after_content' => '', ]` (array)<br>`$user` (User)<br>`$feed` (Feed) |

### Example

```php
add_filter('fluent_community/new_feed_everybody_notification/email_sections', function ($sections, $user, $feed) {
    return $sections;
}, 10, 3);
```

**Related:** [`fluent_community/new_feed_notification/email_sections`](#fluent-community-new-feed-notification-email-sections)

<a id="fluent-community-new-feed-notification-email-sections"></a>

## `fluent_community/new_feed_notification/email_sections`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters extra HTML injected into the per-space "new post" notification email.

The two strings are substituted into the `<!--email_content_before-->` and `<!--email_content_after-->` markers in the assembled template, so an empty value leaves the marker in place as an HTML comment. It is applied once per recipient inside the sending loop, with that recipient's user model, which makes per-user personalisation possible but also means the callback runs hundreds of times for a busy space — keep it cheap. The output is not escaped.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$sections` | `array` | `before_content` and `after_content`, both empty strings by default. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The recipient. |
| 3 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post being announced. |

**Return:** `array` — only the `before_content` and `after_content` keys are read, and only when non-empty.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:198` | `[ 'before_content' => '', 'after_content' => '', ]` (array)<br>`$user` (User)<br>`$feed` (Feed) |

### Example

```php
add_filter('fluent_community/new_feed_notification/email_sections', function ($sections, $user, $feed) {
    return $sections;
}, 10, 3);
```

**Related:** [`fluent_community/new_feed_everybody_notification/email_sections`](#fluent-community-new-feed-everybody-notification-email-sections) · [`fluent_community/comment_notification/email_sections`](#fluent-community-comment-notification-email-sections)

<a id="fluent-community-post-email-subject"></a>

## `fluent_community/post_email_subject`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets the subject of a new post email or an announcement email.

The `role` says which email this is: `space`, `mentioned`, `announcement` or `follower`. The subject is reduced to one plain line afterwards, so a line break or HTML in your value is removed. The filter runs once per recipient, so the subject can carry the recipient's name.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$subject` | `string` | — |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | — |
| 3 | `$recipient` | `User` | — |
| 4 | `$role` | `string` | space, mentioned, announcement or follower |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/Types/PostEmail.php:124` | `$subject` (mixed)<br>`$this->feed()` (Feed)<br>`$this->recipient` (mixed)<br>`$this->role` (mixed) |

### Example

```php
add_filter('fluent_community/post_email_subject', function ($subject, $feed, $recipient, $role) {
    return $subject;
}, 10, 4);
```

**Related:** [`fluent_community/comment_email_subject`](#fluent-community-comment-email-subject) · [`fluent_community/emails/post_preheader`](#fluent-community-emails-post-preheader)

<a id="fluent-community-pro-use-email-layout"></a>

## `fluent_community/pro/use_email_layout`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Sends the older Pro emails on a site that has the shared email layout.

Pro runs on a base plugin that has no `app/Services/Emails`, so every Pro sender asks whether the shared layout is there. Return `false` to send the older emails even when it is. Returning `true` on a base plugin without the layout does nothing: the layout must exist.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$available` | `bool` | Whether the shared email layout is there. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/ProHelper.php:457` | `true` (bool) |

### Example

```php
add_filter('fluent_community/pro/use_email_layout', function ($available) {
    return $available;
}, 10, 1);
```

**Related:** [`fluent_community/emails/registry`](#fluent-community-emails-registry)

<a id="fluent-community-smartcode-fallback"></a>

## `fluent_community/smartcode_fallback`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Filters what an unresolvable smart code is replaced with.

Applied at three points, all of them structural failures rather than missing data: an empty placeholder, one with no dot separator, and one whose value key is empty. A placeholder with a valid group but an unknown group name goes to `fluent_community/smartcode_group_callback_{group}` instead. The default is the matched text itself, which is why an unrecognised code appears verbatim in the output; return an empty string to strip them instead. The user may be `null`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$match` | `string` | The full matched placeholder, including its delimiters. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The user the codes are being parsed for, or `null`. |

**Return:** `string` — the replacement text, inserted into the output as-is.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/SmartCodeParser.php:277` | `$matches[0]` (array)<br>`static::$store['user']` (array) |
| Core | `fluent-community/app/Services/SmartCodeParser.php:285` | `$matches[0]` (array)<br>`static::$store['user']` (array) |
| Core | `fluent-community/app/Services/SmartCodeParser.php:293` | `$matches[0]` (array)<br>`static::$store['user']` (array) |

### Example

```php
add_filter('fluent_community/smartcode_fallback', function ($match, $user) {
    return $match;
}, 10, 2);
```

**Related:** [`fluent_community/smartcode_group_callback_{dataKey}`](#fluent-community-smartcode-group-callback-dataKey)

<a id="fluent-community-smartcode-group-callback-dataKey"></a>

## `fluent_community/smartcode_group_callback_{dataKey}`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Resolves smart codes belonging to a group core does not handle.

The suffix is the part before the first dot, so `{​{crm.company}​}` reaches `fluent_community/smartcode_group_callback_crm`. It is the default branch of the parser, so the built-in groups `site`, `user`, `community`, `section` and `course` never reach it. Note the first argument is the raw matched placeholder, not the default value — returning it unchanged leaves the code visible, and the supplied default arrives separately as the third argument. Any trailing transformer such as `ucfirst` is applied to whatever you return.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$match` | `string` | The full matched placeholder, including delimiters. |
| 2 | `$valueKey` | `string` | The part after the group name and before any default or transformer. |
| 3 | `$defaultValue` | `string` | The fallback supplied in the placeholder after the first pipe. Empty when none was given. |
| 4 | `$user` | `\FluentCommunity\App\Models\User` | The user the codes are being parsed for, or `null`. |

**Return:** `string` — the resolved value. A falsy return skips the transformer step.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/SmartCodeParser.php:333` | `$matches[0]` (array)<br>`$valueKey` (mixed)<br>`$defaultValue` (mixed)<br>`static::$store['user']` (array) |

### Example

```php
add_filter('fluent_community/smartcode_group_callback_{dataKey}', function ($match, $valueKey, $defaultValue, $user) {
    return $match;
}, 10, 4);
```

**Related:** [`fluent_community/smartcode_fallback`](#fluent-community-smartcode-fallback)

<a id="fluent-community-smartcode-site-keys"></a>

## `fluent_community/smartcode/site_keys`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets which site values a smart code may read.

The default list is deliberately short — the site URL, the WordPress URL and the tagline — because the people writing templates include course creators, and the underlying WordPress call would otherwise hand out the administrator's email address and the WordPress version. The site name and the login URL are handled separately and are always available. A key that is not on the list falls back to the smart code's own default value. The match is strict, so return a flat list of strings. The list arrives complete, so return the full list you want rather than only your additions, or existing templates stop resolving. Values are still escaped for their context, so an allowed key cannot smuggle markup — but it can disclose data.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$allowedKeys` | `string[]` | The site keys a smart code may read. |

**Return:** `string[]` — compared strictly, so strings only.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/SmartCodeParser.php:425` | `[ 'url', 'wpurl', 'description' ]` (array) |

### Example

```php
add_filter('fluent_community/smartcode/site_keys', function ($allowedKeys) {
    return $allowedKeys;
}, 10, 1);
```

<a id="fluent-community-smartcode-user-fields"></a>

## `fluent_community/smartcode/user_fields`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/SmartCodeParser.php:474` | `array (11 items)` (array) |

### Example

```php
add_filter('fluent_community/smartcode/user_fields', function ($param1) {
    return $param1;
}, 10, 1);
```

<a id="fluent-community-smartcode-user-meta-keys"></a>

## `fluent_community/smartcode/user_meta_keys`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/SmartCodeParser.php:514` | `[]` (array) |

### Example

```php
add_filter('fluent_community/smartcode/user_meta_keys', function ($param1) {
    return $param1;
}, 10, 1);
```

<a id="fluent-community-verified-email-senders"></a>

## `fluent_community/verified_email_senders`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the sender addresses offered when configuring community emails.

Populated from FluentSMTP's configured sender mappings, and empty when FluentSMTP is not installed. It is a flat list of email addresses surfaced to the admin screen as `verified_email_senders`; it drives the selectable options only and enforces nothing at send time.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$verifiedSenders` | `array` | Email address strings. |

**Return:** `array` — a flat list of email addresses.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:1910` | `$verifiedSenders` (mixed) |

### Example

```php
add_filter('fluent_community/verified_email_senders', function ($verifiedSenders) {
    return $verifiedSenders;
}, 10, 1);
```

