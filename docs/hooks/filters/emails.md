---
title: "Emails Filters"
description: "Emails filter hooks for FluentCommunity."
---

# Emails Filters

37 unique filter hooks currently map to this category, across 39 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/announcement_email/hold`](#fluent-community-announcement-email-hold) | Core | 1 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:438` |
| [`fluent_community/announcement_email/recipients_query`](#fluent-community-announcement-email-recipients-query) | Core | 1 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:458` |
| [`fluent_community/comment_email_subject`](#fluent-community-comment-email-subject) | Core | 1 | `fluent-community/app/Services/Emails/Types/CommentEmail.php:238` |
| [`fluent_community/comment_notification/email_sections`](#fluent-community-comment-notification-email-sections) | Core | 1 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:367` |
| [`fluent_community/course_smart_codes`](#fluent-community-course-smart-codes) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/ProHelper.php:292` |
| [`fluent_community/default_course_email_notification`](#fluent-community-default-course-email-notification) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/ProHelper.php:304` |
| [`fluent_community/default_lesson_email_notification`](#fluent-community-default-lesson-email-notification) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/ProHelper.php:326` |
| [`fluent_community/digest_email_body`](#fluent-community-digest-email-body) | Core | 1 | `fluent-community/app/Services/Libs/DailyDigest.php:102` |
| [`fluent_community/digest_email_subject`](#fluent-community-digest-email-subject) | Core | 1 | `fluent-community/app/Services/Libs/DailyDigest.php:135` |
| [`fluent_community/digest_notification/email_sections`](#fluent-community-digest-notification-email-sections) | Core | 1 | `fluent-community/app/Services/Libs/DailyDigest.php:89` |
| [`fluent_community/email_notification_settings`](#fluent-community-email-notification-settings) | Core | 1 | `fluent-community/app/Functions/Utility.php:669` |
| [`fluent_community/email_settings_api_response`](#fluent-community-email-settings-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/AdminController.php:421` |
| [`fluent_community/emails/admin_list`](#fluent-community-emails-admin-list) | Core | 1 | `fluent-community/app/Http/Controllers/AdminController.php:290` |
| [`fluent_community/emails/body`](#fluent-community-emails-body) | Core | 1 | `fluent-community/app/Services/Emails/BaseEmail.php:384` |
| [`fluent_community/emails/part_settings`](#fluent-community-emails-part-settings) | Core | 1 | `fluent-community/app/Services/Emails/BaseEmail.php:155` |
| [`fluent_community/emails/post_attachment_html`](#fluent-community-emails-post-attachment-html) | Core | 1 | `fluent-community/app/Services/Emails/Content/PostContent.php:378` |
| [`fluent_community/emails/post_call_to_action`](#fluent-community-emails-post-call-to-action) | Core | 1 | `fluent-community/app/Services/Emails/Content/PostContent.php:201` |
| [`fluent_community/emails/post_preheader`](#fluent-community-emails-post-preheader) | Core | 1 | `fluent-community/app/Services/Emails/Types/PostEmail.php:223` |
| [`fluent_community/emails/post_title`](#fluent-community-emails-post-title) | Core | 1 | `fluent-community/app/Services/Emails/Content/PostContent.php:105` |
| [`fluent_community/emails/preview`](#fluent-community-emails-preview) | Core | 1 | `fluent-community/app/Services/Emails/EmailPreview.php:86` |
| [`fluent_community/emails/preview_keys`](#fluent-community-emails-preview-keys) | Core | 1 | `fluent-community/app/Services/Emails/EmailPreview.php:59` |
| [`fluent_community/emails/registry`](#fluent-community-emails-registry) | Core | 1 | `fluent-community/app/Services/Emails/EmailRegistry.php:112` |
| [`fluent_community/emails/render`](#fluent-community-emails-render) | Core | 1 | `fluent-community/app/Services/Emails/BaseEmail.php:329` |
| [`fluent_community/emails/sections`](#fluent-community-emails-sections) | Core | 1 | `fluent-community/app/Services/Emails/BaseEmail.php:358` |
| [`fluent_community/emails/text`](#fluent-community-emails-text) | Core | 1 | `fluent-community/app/Services/Emails/BaseEmail.php:255` |
| [`fluent_community/emails/theme`](#fluent-community-emails-theme) | Core | 1 | `fluent-community/app/Services/Emails/EmailTheme.php:122` |
| [`fluent_community/lesson_smart_codes`](#fluent-community-lesson-smart-codes) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/ProHelper.php:313` |
| [`fluent_community/new_feed_everybody_notification/email_sections`](#fluent-community-new-feed-everybody-notification-email-sections) | Core | 1 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:500` |
| [`fluent_community/new_feed_notification/email_sections`](#fluent-community-new-feed-notification-email-sections) | Core | 1 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:198` |
| [`fluent_community/post_email_subject`](#fluent-community-post-email-subject) | Core | 1 | `fluent-community/app/Services/Emails/Types/PostEmail.php:202` |
| [`fluent_community/pro/use_email_layout`](#fluent-community-pro-use-email-layout) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/ProHelper.php:457` |
| [`fluent_community/smartcode_fallback`](#fluent-community-smartcode-fallback) | Core | 3 | `fluent-community/app/Services/SmartCodeParser.php:296` |
| [`fluent_community/smartcode_group_callback_{dataKey}`](#fluent-community-smartcode-group-callback-dataKey) | Core | 1 | `fluent-community/app/Services/SmartCodeParser.php:352` |
| [`fluent_community/smartcode/site_keys`](#fluent-community-smartcode-site-keys) | Core | 1 | `fluent-community/app/Services/SmartCodeParser.php:444` |
| [`fluent_community/smartcode/user_fields`](#fluent-community-smartcode-user-fields) | Core | 1 | `fluent-community/app/Services/SmartCodeParser.php:493` |
| [`fluent_community/smartcode/user_meta_keys`](#fluent-community-smartcode-user-meta-keys) | Core | 1 | `fluent-community/app/Services/SmartCodeParser.php:533` |
| [`fluent_community/verified_email_senders`](#fluent-community-verified-email-senders) | Core | 1 | `fluent-community/app/Functions/Utility.php:1927` |

<a id="fluent-community-announcement-email-hold"></a>

## `fluent_community/announcement_email/hold`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Stops an announcement email run before the recipients are queried, when you return true.

It runs inside the background job that mails an announcement. At that point the post and its in-app notification have been confirmed, and the recipient query has not run. A hold ends the job quietly: nothing is sent and nothing is rescheduled. Core does not retry, and it keeps no per-recipient record of who already got the email. A hold without a plan to resume drops the announcement for good.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$hold` | `bool` | Whether to stop the run. False by default. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The announcement post. |
| 3 | `$lastSendUserId` | `int` | The last member mailed in the previous batch, 0 on the first batch. |

**Return:** `bool`. Core tests it for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:438` | `false` (bool)<br>`$feed` (Feed)<br>`(int) $lastSendUserId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/announcement_email/hold', function ($hold, $feed, $lastSendUserId) {
    // Change $hold here, using the other arguments if needed...
    return $hold;
}, 10, 3);
```

**Related:** [`fluent_community/announcement_email/recipients_query`](#fluent-community-announcement-email-recipients-query)

<a id="fluent-community-announcement-email-recipients-query"></a>

## `fluent_community/announcement_email/recipients_query`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Narrows who gets an announcement email.

The query already holds the rules that make an announcement safe to send. The member belongs to the announcement's space and is active in it. Their community profile is active. They have not turned off announcement emails, unless they turned them back on for this space. Those clauses are the access control. Add conditions to the query and return it. A listener that clears the conditions, or returns a new query, mails a private space's announcement to every WordPress user on the site. Each of those emails carries links built for its recipient.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$recipients` | `\FluentCommunity\Framework\Database\Orm\Builder` | The recipient query. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The announcement post. |

**Return:** `\FluentCommunity\Framework\Database\Orm\Builder`. Core uses the returned query directly, so you must return it.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:458` | `$recipients` (mixed)<br>`$feed` (Feed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/announcement_email/recipients_query', function ($recipients, $feed) {
    // Change $recipients here, using the other arguments if needed...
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

The `role` says why the member gets the email: `post_author`, `parent_author`, `mentioned` or `thread`. The filter runs once per recipient. Core then turns the subject into one plain line: it strips HTML and replaces line breaks with spaces. If an admin replaced the subject text through `fluent_community/emails/text`, that text is used instead of your value.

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
| Core | `fluent-community/app/Services/Emails/Types/CommentEmail.php:238` | `$subject` (mixed)<br>`$this->comment` (Comment)<br>`$this->recipient` (mixed)<br>`$this->role` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/comment_email_subject', function ($subject, $comment, $recipient, $role) {
    // Change $subject here, using the other arguments if needed...
    return $subject;
}, 10, 4);
```

**Related:** [`fluent_community/post_email_subject`](#fluent-community-post-email-subject)

<a id="fluent-community-comment-notification-email-sections"></a>

## `fluent_community/comment_notification/email_sections`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Adds extra HTML to the new comment and reply notification email.

This filter works like the post notification filters. The difference is the third argument: it is the comment, not the post. Reach the post through `$comment->post` if you need it. Core applies the filter once per recipient in the send loop.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$sections` | `array` | `before_content` and `after_content`, both empty strings by default. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The recipient. |
| 3 | `$comment` | `\FluentCommunity\App\Models\Comment` | The comment that the email is about. |

**Return:** `array`. Core reads only `before_content` and `after_content`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:367` | `[ 'before_content' => '', 'after_content' => '', ]` (array)<br>`$user` (User)<br>`$comment` (Comment) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/comment_notification/email_sections', function ($sections, $user, $comment) {
    // Change $sections here, using the other arguments if needed...
    return $sections;
}, 10, 3);
```

**Related:** [`fluent_community/new_feed_notification/email_sections`](#fluent-community-new-feed-notification-email-sections)

<a id="fluent-community-course-smart-codes"></a>

## `fluent_community/course_smart_codes`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Sets the smart codes offered in course section notification emails.

The value maps each placeholder token to a label. The editor uses it to fill its insert menu. A token you add here is only offered to the author. You must wire up its replacement yourself, or the token appears as literal text in the email.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$smartCodes` | `array` | Map of `{​{token}​}` => label. |

**Return:** The smart code map.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/ProHelper.php:292` | `array (6 keys: {&#8203;{section.title}&#8203;}, {&#8203;{section.url}&#8203;}, {&#8203;{course.title}&#8203;}, …)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/course_smart_codes', function ($smartCodes) {
    // Change $smartCodes here...
    return $smartCodes;
}, 10, 1);
```

**Related:** [`fluent_community/default_course_email_notification`](#fluent-community-default-course-email-notification)

<a id="fluent-community-default-course-email-notification"></a>

## `fluent_community/default_course_email_notification`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Sets the default subject and message of course section notification emails.

The editor starts a section's notification from this template. A section that has its own saved text keeps it. The default text uses the smart codes from `fluent_community/course_smart_codes`. The shipped message depends on the base plugin. With the shared email layout it is one line, and the email lists the lessons itself. Without the layout it is the longer text that carries the section link.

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

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/default_course_email_notification', function ($notification) {
    // Change $notification here...
    return $notification;
}, 10, 1);
```

**Related:** [`fluent_community/course_smart_codes`](#fluent-community-course-smart-codes)

<a id="fluent-community-default-lesson-email-notification"></a>

## `fluent_community/default_lesson_email_notification`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Sets the default subject and message of the email sent when a lesson opens.

The value is an array with `subject` and `message`. Both accept the lesson smart codes. These are defaults only. The lesson email editor starts from them, and Pro fills them in when a lesson email is turned on with an empty subject or body. A lesson with its own saved subject and body keeps them. The shipped message depends on the base plugin. With the shared email layout it is one line, because the email itself adds the lesson button and the sign-off. Without the layout it is the longer text that carries the lesson link.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/ProHelper.php:326` | `array (2 keys: subject, // The redesigned email adds the lesson button and sign-off; an older base plugin does not 'message')` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/default_lesson_email_notification', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

**Related:** [`fluent_community/lesson_smart_codes`](#fluent-community-lesson-smart-codes) · [`fluent_community/default_course_email_notification`](#fluent-community-default-course-email-notification)

<a id="fluent-community-digest-email-body"></a>

## `fluent_community/digest_email_body`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets the complete HTML body of a digest email.

This is the last digest hook before the mailer gets the email. The logo, the footer, the signed notification preferences link and the `fluent_community/digest_notification/email_sections` HTML are already in place. A marker comment that got section HTML is gone; a marker whose section was empty is still in the HTML. The filter runs once for every member who gets a digest. It does not run when the digest has nothing to send.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$emailBody` | `string` | The complete HTML body. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The recipient. |

**Return:** `string`. Core sends the HTML body as it is.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Libs/DailyDigest.php:102` | `$emailBody` (mixed)<br>`$this->user` (User) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/digest_email_body', function ($emailBody, $user) {
    // Change $emailBody here, using the other arguments if needed...
    return $emailBody;
}, 10, 2);
```

**Related:** [`fluent_community/digest_email_subject`](#fluent-community-digest-email-subject) · [`fluent_community/digest_notification/email_sections`](#fluent-community-digest-notification-email-sections)

<a id="fluent-community-digest-email-subject"></a>

## `fluent_community/digest_email_subject`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets the subject line of a digest email.

The default subject is `Your week in {community name}`, or the admin's own subject text when one is set. The third argument is the member's unread notification count, so you can add it without counting again. The filter runs once per recipient.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$emailSubject` | `string` | The composed subject line. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The recipient. |
| 3 | `$notificationCount` | `int` | Unread notifications since the member's last digest, at most 10. |

**Return:** `string`. The subject line.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Libs/DailyDigest.php:135` | `$emailSubject` (mixed)<br>`$this->user` (User)<br>`count($this->getUnreadNotifications())` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/digest_email_subject', function ($emailSubject, $user, $notificationCount) {
    // Change $emailSubject here, using the other arguments if needed...
    return $emailSubject;
}, 10, 3);
```

**Related:** [`fluent_community/digest_email_body`](#fluent-community-digest-email-body)

<a id="fluent-community-digest-notification-email-sections"></a>

## `fluent_community/digest_notification/email_sections`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Adds extra HTML to a member's digest email.

This is the only one of the four section filters with two arguments. A digest covers many posts, so there is no single post or comment to pass. Core applies it while it composes one recipient's digest. The email is fully built at that point, logo and footer included. `fluent_community/digest_email_body` sees the finished HTML right after this filter.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$sections` | `array` | `before_content` and `after_content`, both empty strings by default. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The digest recipient. |

**Return:** `array`. Core reads only `before_content` and `after_content`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Libs/DailyDigest.php:89` | `[ 'before_content' => '', 'after_content' => '', ]` (array)<br>`$this->user` (User) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/digest_notification/email_sections', function ($sections, $user) {
    // Change $sections here, using the other arguments if needed...
    return $sections;
}, 10, 2);
```

**Related:** [`fluent_community/digest_email_body`](#fluent-community-digest-email-body)

<a id="fluent-community-email-notification-settings"></a>

## `fluent_community/email_notification_settings`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the community's email settings: the sender identity, the footer, the digest schedule and the notification switches.

The array arrives with the stored values merged over the defaults. If the filter changes the footer, core rebuilds the footer HTML from the new value. Core remembers the result for the rest of the request, so a filter added after the first read has no effect.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$settings` | `array` | The email settings. |

**Return:** `array`. Core uses it as returned. It does not limit the keys.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:669` | `$settings` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/email_notification_settings', function ($settings) {
    // Change $settings here...
    return $settings;
}, 10, 1);
```

**Related:** [`fluent_community/powered_by_text`](/hooks/filters/miscellaneous#fluent-community-powered-by-text)

<a id="fluent-community-email-settings-api-response"></a>

## `fluent_community/email_settings_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the data that the email notification settings screen loads.

When no email logo is set, core adds the general site logo as `global_logo`, so the form can preview a fallback. The two are separate keys, and only `logo` is saved. Saving the form with a changed digest day or time unschedules every pending digest run. A callback that rewrites those values in this response can therefore change the Action Scheduler queue when the admin saves.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | A single `email_settings` key. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`. The response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/AdminController.php:421` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/email_settings_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/verified_email_senders`](#fluent-community-verified-email-senders)

<a id="fluent-community-emails-admin-list"></a>

## `fluent_community/emails/admin_list`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the list of built-in emails that Settings → Email Templates shows.

Every entry carries `key`, `title`, `group`, `roles`, `previewable`, `editable`, `customized` and `needs_attention`. Core sets the last three to `false`. Pro's email customizer sets them here: `editable` for an email it can edit, `customized` for one with a saved template, and `needs_attention` for a saved template that no longer validates. Use the filter to mark your own email as editable, or to take an email off the screen.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$emails` | `array` | [ [ key, title, group, roles, previewable, editable, customized ] ] |

**Return:** The list of emails, as an array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/AdminController.php:290` | `$emails` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/emails/admin_list', function ($emails) {
    // Change $emails here...
    return $emails;
}, 10, 1);
```

**Related:** [`fluent_community/emails/registry`](#fluent-community-emails-registry) · [`fluent_community/emails/preview_keys`](#fluent-community-emails-preview-keys)

<a id="fluent-community-emails-body"></a>

## `fluent_community/emails/body`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Replaces the body HTML of a built-in email, so you decide the order of its parts.

Return `null` to keep the built-in order: the intro, then the sections, then the activity footer. The second argument holds the rendered parts by key, with `intro` and `activity` among them, after any section filter removed a section. Pro's email customizer hooks this filter to build the body from the template an admin wrote. `EmailPreview::parts()` also hooks it at priority 99999 to read the parts without changing the body, so keep the value you receive if you do not replace it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$body` | `string&#124;null` | Body html to use, or null for the built-in order. |
| 2 | `$parts` | `array` | [ 'intro' => html, 'activity' => html ] + the sections, by key. |
| 3 | `$key` | `string` | Registry key of the email. |
| 4 | `$context` | `array` | Data for the email. |
| 5 | `$email` | `BaseEmail` | The email, for its smart tag values. |

**Return:** The body HTML to use, or `null` for the built-in order.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/BaseEmail.php:384` | `null` (mixed)<br>`array_merge([ 'intro' => $intro, 'activity' => $cardFooter ], $sections)` (mixed)<br>`$this->key()` (mixed)<br>`$this->context()` (mixed)<br>`$this` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/emails/body', function ($body, $parts, $key, $context, $email) {
    // Change $body here, using the other arguments if needed...
    return $body;
}, 10, 5);
```

**Related:** [`fluent_community/emails/text`](#fluent-community-emails-text) · [`fluent_community/emails/part_settings`](#fluent-community-emails-part-settings)

<a id="fluent-community-emails-part-settings"></a>

## `fluent_community/emails/part_settings`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Chooses the options of one part of an email, for example the layout of the top posts in the weekly digest.

Return `[ option => value ]` for the part in the second argument. An option you do not set keeps its default, and a value that is not one of the choices of a choice option falls back to the default too. The parts and their options come from `partOptions()` on the email class, where each option is a `toggle` or a `choice`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$settings` | `array` | [ option => value ] |
| 2 | `$part` | `string` | Part key, e.g. "top_posts". |
| 3 | `$key` | `string` | Registry key of the email. |
| 4 | `$context` | `array` | Data for the email. |

**Return:** An array of values, keyed by option name.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/BaseEmail.php:155` | `[]` (array)<br>`$part` (mixed)<br>`$this->key()` (mixed)<br>`$this->context()` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/emails/part_settings', function ($settings, $part, $key, $context) {
    // Change $settings here, using the other arguments if needed...
    return $settings;
}, 10, 4);
```

<a id="fluent-community-emails-post-attachment-html"></a>

## `fluent_community/emails/post_attachment_html`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets the attachment block of a post email, for example for a post type that the core emails do not know.

Core builds this block for a poll, files, an image grid, a video, a link preview and a single image or GIF. For any other post the HTML starts empty, and you can build the block here. For an event post, the event card is already at the top of the HTML. Write email-safe markup: tables and inline styles. Escape your own values. The `$url` is a link slot for the post: each recipient's email fills in that recipient's own signed URL. The block is built once per post and shared by every recipient.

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

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/emails/post_attachment_html', function ($html, $feed, $url) {
    // Change $html here, using the other arguments if needed...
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

Return an empty string to keep the built-in label. Your label applies to every post email, announcements included. For example, an add-on post type can say `RSVP` where the built-in text says `View post`. The filter does not run for an event post, because the event emails set their own label. The label is read once per post, not once per recipient.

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

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/emails/post_call_to_action', function ($label, $feed) {
    // Change $label here, using the other arguments if needed...
    return $label;
}, 10, 2);
```

**Related:** [`fluent_community/emails/post_title`](#fluent-community-emails-post-title) · [`fluent_community/emails/post_attachment_html`](#fluent-community-emails-post-attachment-html)

<a id="fluent-community-emails-post-preheader"></a>

## `fluent_community/emails/post_preheader`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets the preview line that an inbox shows after the subject of a post email.

The `role` tells you which email core is building: `space`, `mentioned`, `announcement` or `follower`. An add-on post type can put the facts that belong in a preview here. The filter does not run for an event post: core shows the event date there itself. If an admin replaced the preview text through `fluent_community/emails/text`, that text is used instead of your value.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$preheader` | `string` | — |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | — |
| 3 | `$role` | `string` | space, mentioned, announcement or follower |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/Types/PostEmail.php:223` | `$preheader` (mixed)<br>`$this->feed()` (Feed)<br>`$this->role` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/emails/post_preheader', function ($preheader, $feed, $role) {
    // Change $preheader here, using the other arguments if needed...
    return $preheader;
}, 10, 3);
```

**Related:** [`fluent_community/post_email_subject`](#fluent-community-post-email-subject)

<a id="fluent-community-emails-post-title"></a>

## `fluent_community/emails/post_title`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets the title of a post as the emails show it.

Core uses this title in post email subjects and headings, in comment email subjects and in weekly digest rows. The value starts as the post's own title. For an event post without a title, core has already put the event title in. Any other post without a title gives an empty string, and an add-on post type can supply a title here. Core trims the result before it uses it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$title` | `string` | The post's own title (or the event title for an event post), `''` when there is none. |
| 2 | `$feed` | `Feed` | The post the email is about. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/Content/PostContent.php:105` | `$title` (mixed)<br>`$feed` (Feed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/emails/post_title', function ($title, $feed) {
    // Change $title here, using the other arguments if needed...
    return $title;
}, 10, 2);
```

**Related:** [`fluent_community/emails/post_call_to_action`](#fluent-community-emails-post-call-to-action) · [`fluent_community/emails/post_preheader`](#fluent-community-emails-post-preheader)

<a id="fluent-community-emails-preview"></a>

## `fluent_community/emails/preview`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Builds the admin preview of an email that core cannot build, such as an email from an add-on.

Core builds its own emails first and gives you the result as the first argument. Return a `BaseEmail` instance for your own key, and keep the value you received for every other key. Anything that is not a `BaseEmail` is dropped and the preview stays empty. The reader is the admin who asked for the preview. Add your key to `fluent_community/emails/preview_keys` as well, or no screen offers the preview.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$email` | `BaseEmail&#124;null` | — |
| 2 | `$key` | `string` | — |
| 3 | `$role` | `string` | — |
| 4 | `$user` | `User` | The admin, who is the reader. |

**Return:** A `BaseEmail` instance, or the value you received.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/EmailPreview.php:86` | `$email` (mixed)<br>`$key` (mixed)<br>`$role` (mixed)<br>`$user` (User) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/emails/preview', function ($email, $key, $role, $user) {
    // Change $email here, using the other arguments if needed...
    return $email;
}, 10, 4);
```

**Related:** [`fluent_community/emails/preview_keys`](#fluent-community-emails-preview-keys) · [`fluent_community/emails/admin_list`](#fluent-community-emails-admin-list)

<a id="fluent-community-emails-preview-keys"></a>

## `fluent_community/emails/preview_keys`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Adds the keys of emails that can build a preview for the admin.

The list sets `previewable` in the email list, and the preview and test routes accept only the keys on it. Add your key here and build the email on `fluent_community/emails/preview`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$keys` | `string[]` | — |

**Return:** The array of email keys.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/EmailPreview.php:59` | `$keys` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/emails/preview_keys', function ($keys) {
    // Change $keys here...
    return $keys;
}, 10, 1);
```

**Related:** [`fluent_community/emails/preview`](#fluent-community-emails-preview)

<a id="fluent-community-emails-registry"></a>

## `fluent_community/emails/registry`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Lists the emails that use the shared layout, so a module can add its own email or change one that ships.

Each entry is keyed by its registry key. It holds `title` (shown to an administrator), `class` (a `BaseEmail` subclass), `sections` (the section titles the email can show) and `group`. After the filter, core fills in the editor data from the class: parts, lock level, texts, tags and roles. Values an entry already sets are kept. Pro adds `follower_post`, `moderation_report`, `quiz_graded` and `certificate` through this filter. The settings screens and the Pro email editor read this list. An email that is not in the list cannot be edited there.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$emails` | `array` | [ key => [ title, class, sections, group? ] ] |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/EmailRegistry.php:112` | `$emails` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/emails/registry', function ($emails) {
    // Change $emails here...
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

The filter runs before the email builds its sections, so it is the cheapest place to take an email over. Return an array with `subject`, `html` and `preview_text` to replace the email. Return `null` to keep the built-in email. If your array has no `subject`, core uses the built-in subject. An empty `html` cancels the email, and nothing is sent. Core replaces the link placeholders that the email offers in your HTML too, for example the post link. Each one is escaped as a URL.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$email` | `array&#124;null` | Return [ 'subject', 'html', 'preview_text' ] to replace the email; an empty html sends nothing. Null keeps the built-in email. |
| 2 | `$key` | `string` | Registry key of the email. |
| 3 | `$context` | `array` | Data for the email (e.g. the recipient). |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/BaseEmail.php:329` | `null` (mixed)<br>`$this->key()` (mixed)<br>`$this->context()` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/emails/render', function ($email, $key, $context) {
    // Change $email here, using the other arguments if needed...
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

The sections arrive as `[ key => html ]` in display order. The order of the array you return is the order in the email. Core drops a section whose value is an empty string or is not a string. If no section is left, the email is not sent. The registry entry for each email lists the section keys that it ships with.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$sections` | `array` | [ key => html ] in display order. |
| 2 | `$key` | `string` | Registry key of the email. |
| 3 | `$context` | `array` | Data for the email. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/BaseEmail.php:358` | `$sections` (mixed)<br>`$this->key()` (mixed)<br>`$this->context()` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/emails/sections', function ($sections, $key, $context) {
    // Change $sections here, using the other arguments if needed...
    return $sections;
}, 10, 3);
```

**Related:** [`fluent_community/emails/render`](#fluent-community-emails-render) · [`fluent_community/emails/registry`](#fluent-community-emails-registry)

<a id="fluent-community-emails-text"></a>

## `fluent_community/emails/text`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Replaces one text of an email, such as the subject, the inbox preview text or a headline.

Return `null` or an empty string to keep the built-in text. Your text can carry smart tags such as `{​{reader.first_name}​}`: the plugin replaces them after the filter. The slot names come from `textSlots()` on the email class, where `subject` and `preheader` belong to the email and every other slot to a body part. A text the email already built for this record, such as a subject a course author wrote for one section, does not reach the filter.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$text` | `string&#124;null` | Text with smart tags such as {​{reader.first_name}​}. Null or '' keeps the built-in text. |
| 2 | `$slot` | `string` | Key from the email's textSlots(), e.g. "subject". |
| 3 | `$key` | `string` | Registry key of the email. |
| 4 | `$role` | `string` | The reader's role, or ''. |
| 5 | `$context` | `array` | Data for the email. |

**Return:** The text to use, or `null` to keep the built-in text.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/BaseEmail.php:255` | `null` (mixed)<br>`$slot` (mixed)<br>`$this->key()` (mixed)<br>`$this->role()` (mixed)<br>`$this->context()` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/emails/text', function ($text, $slot, $key, $role, $context) {
    // Change $text here, using the other arguments if needed...
    return $text;
}, 10, 5);
```

**Related:** [`fluent_community/emails/body`](#fluent-community-emails-body)

<a id="fluent-community-emails-theme"></a>

## `fluent_community/emails/theme`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Changes the colours, the font and the spacing of every email that uses the shared layout.

The theme is one flat array of literal CSS values: `ground`, `surface`, `ink`, `muted`, `faint`, `line`, `quote`, `accent`, `accent_ink`, `font`, `radius`, `radius_sm`, `width` and `pad`. The `accent` and `accent_ink` colours come from the portal's primary button colours. Core checks every value you return against its default. A colour must be a hex value. `radius`, `radius_sm` and `pad` must be one or two digits plus `px`. `width` is a plain number from 480 to 800. `font` may hold only letters, digits, spaces, commas, quotes and hyphens. A value that fails its check falls back to its default, so it never reaches the email. Core builds the theme once per request and caches it. The filter therefore runs once, however many emails the request sends.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$theme` | `array` | Colour, font and spacing values (literal CSS). |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Emails/EmailTheme.php:122` | `$defaults` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/emails/theme', function ($theme) {
    // Change $theme here...
    return $theme;
}, 10, 1);
```

**Related:** [`fluent_community/emails/sections`](#fluent-community-emails-sections) · [`fluent_community/emails/render`](#fluent-community-emails-render)

<a id="fluent-community-lesson-smart-codes"></a>

## `fluent_community/lesson_smart_codes`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Lists the smart codes that the lesson email editor offers, as code to label.

The shipped codes are `{​{lesson.title}​}`, `{​{lesson.url}​}`, `{​{section.title}​}`, `{​{course.title}​}`, `{​{user.display_name}​}`, `{​{community.name}​}` and `{​{community.name_with_url}​}`. The list drives the editor only. The editor offers a code you add here to the author. Also parse that code where the email text is rendered, or it reaches the member as literal text.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/ProHelper.php:313` | `array (7 keys: {&#8203;{lesson.title}&#8203;}, {&#8203;{lesson.url}&#8203;}, {&#8203;{section.title}&#8203;}, …)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/lesson_smart_codes', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

**Related:** [`fluent_community/default_lesson_email_notification`](#fluent-community-default-lesson-email-notification) · [`fluent_community/course_smart_codes`](#fluent-community-course-smart-codes)

<a id="fluent-community-new-feed-everybody-notification-email-sections"></a>

## `fluent_community/new_feed_everybody_notification/email_sections`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Adds extra HTML to the announcement email that goes to every member of a space for a post with the everyone tag.

This is a separate call site from the space notification, with the same arguments, because a different routine builds each email. A callback that should apply to both must be attached to both hooks. The markers work the same way. Core also applies it once per recipient in the send loop.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$sections` | `array` | `before_content` and `after_content`, both empty strings by default. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The recipient. |
| 3 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post that the email announces. |

**Return:** `array`. Core reads only `before_content` and `after_content`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:500` | `[ 'before_content' => '', 'after_content' => '', ]` (array)<br>`$user` (User)<br>`$feed` (Feed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/new_feed_everybody_notification/email_sections', function ($sections, $user, $feed) {
    // Change $sections here, using the other arguments if needed...
    return $sections;
}, 10, 3);
```

**Related:** [`fluent_community/new_feed_notification/email_sections`](#fluent-community-new-feed-notification-email-sections)

<a id="fluent-community-new-feed-notification-email-sections"></a>

## `fluent_community/new_feed_notification/email_sections`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Adds extra HTML to the new post email for space subscribers and mentioned members.

Core puts the two strings in place of the `<!--email_content_before-->` and `<!--email_content_after-->` markers in the finished email. An empty value leaves the marker in place as an HTML comment. Core applies the filter once per recipient in the send loop, with that recipient's user model. You can personalise per member, but the callback can run hundreds of times for a busy space, so keep it cheap. Core does not escape your HTML.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$sections` | `array` | `before_content` and `after_content`, both empty strings by default. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The recipient. |
| 3 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post that the email is about. |

**Return:** `array`. Core reads only the `before_content` and `after_content` keys, and only when they are not empty.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:198` | `[ 'before_content' => '', 'after_content' => '', ]` (array)<br>`$user` (User)<br>`$feed` (Feed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/new_feed_notification/email_sections', function ($sections, $user, $feed) {
    // Change $sections here, using the other arguments if needed...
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

The `role` says which email this is: `space`, `mentioned`, `announcement` or `follower`. The filter runs once per recipient, so the subject can carry the recipient's name. Core then turns the subject into one plain line: it strips HTML and replaces line breaks with spaces. If an admin replaced the subject text through `fluent_community/emails/text`, that text is used instead of your value.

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
| Core | `fluent-community/app/Services/Emails/Types/PostEmail.php:202` | `$subject` (mixed)<br>`$this->feed()` (Feed)<br>`$this->recipient` (mixed)<br>`$this->role` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/post_email_subject', function ($subject, $feed, $recipient, $role) {
    // Change $subject here, using the other arguments if needed...
    return $subject;
}, 10, 4);
```

**Related:** [`fluent_community/comment_email_subject`](#fluent-community-comment-email-subject) · [`fluent_community/emails/post_preheader`](#fluent-community-emails-post-preheader)

<a id="fluent-community-pro-use-email-layout"></a>

## `fluent_community/pro/use_email_layout`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Makes Pro send its older emails on a site that has the shared email layout.

Pro can run on an older base plugin that has no `app/Services/Emails`. Every Pro sender therefore asks whether the shared layout is there. Return `false` to send the older emails even when the layout exists. Returning `true` on a base plugin without the layout does nothing, because the layout must exist.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$available` | `bool` | Whether the shared email layout is there. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/ProHelper.php:457` | `true` (bool) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/pro/use_email_layout', function ($available) {
    // Change $available here...
    return $available;
}, 10, 1);
```

**Related:** [`fluent_community/emails/registry`](#fluent-community-emails-registry)

<a id="fluent-community-smartcode-fallback"></a>

## `fluent_community/smartcode_fallback`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Sets what replaces a smart code that the parser cannot read.

Core applies it in three cases, all of them broken codes: an empty code, a code with no dot, and a code with an empty value key. A well-formed code with no data behind it does not reach this filter. A well-formed code whose group core does not know goes to `fluent_community/smartcode_group_callback_{group}` instead. The default is the matched text itself, so an unreadable code appears as written. Return an empty string to remove such codes. The user can be `null`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$match` | `string` | The full matched code, including its delimiters. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The user the codes are parsed for, or `null`. |

**Return:** `string`. The replacement text, which core inserts as it is.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/SmartCodeParser.php:296` | `$matches[0]` (array)<br>`static::$store['user']` (array) |
| Core | `fluent-community/app/Services/SmartCodeParser.php:304` | `$matches[0]` (array)<br>`static::$store['user']` (array) |
| Core | `fluent-community/app/Services/SmartCodeParser.php:312` | `$matches[0]` (array)<br>`static::$store['user']` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/smartcode_fallback', function ($match, $user) {
    // Change $match here, using the other arguments if needed...
    return $match;
}, 10, 2);
```

**Related:** [`fluent_community/smartcode_group_callback_{dataKey}`](#fluent-community-smartcode-group-callback-dataKey)

<a id="fluent-community-smartcode-group-callback-dataKey"></a>

## `fluent_community/smartcode_group_callback_{dataKey}`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Resolves smart codes of a group that core does not handle.

The suffix is the part before the first dot, so `{​{crm.company}​}` reaches `fluent_community/smartcode_group_callback_crm`. It is the default branch of the parser. The built-in groups `site`, `user`, `community`, `section`, `lesson` and `course` never reach it. The first argument is the raw matched code, not the default value. If you return it unchanged, the code stays visible. The default from the code arrives as the third argument. Core applies any trailing transformer, such as `ucfirst`, to what you return. Core does not escape values from this filter, so escape them yourself.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$match` | `string` | The full matched code, including delimiters. |
| 2 | `$valueKey` | `string` | The part after the group name and before any default or transformer. |
| 3 | `$defaultValue` | `string` | The fallback written in the code after the first pipe. Empty when there is none. |
| 4 | `$user` | `\FluentCommunity\App\Models\User` | The user the codes are parsed for, or `null`. |

**Return:** `string`. The resolved value. A falsy return skips the transformer step.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/SmartCodeParser.php:352` | `$matches[0]` (array)<br>`$valueKey` (mixed)<br>`$defaultValue` (mixed)<br>`static::$store['user']` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/smartcode_group_callback_{dataKey}', function ($match, $valueKey, $defaultValue, $user) {
    // Change $match here, using the other arguments if needed...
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

The default list is short on purpose: the site URL, the WordPress URL and the tagline. Course creators write templates too. The WordPress call behind this filter would also return the administrator's email address and the WordPress version. The site name and the login URL are handled separately and are always available. A key that is not on the list falls back to the smart code's own default value. The match is strict, so return a flat list of strings. The list arrives complete. Return the full list you want, not only your additions, or existing templates stop resolving. Core still escapes the values for their context, so an allowed key cannot add markup. It can still disclose data.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$allowedKeys` | `string[]` | The site keys that a smart code may read. |

**Return:** `string[]`. Compared strictly, so return strings only.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/SmartCodeParser.php:444` | `[ 'url', 'wpurl', 'description' ]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/smartcode/site_keys', function ($allowedKeys) {
    // Change $allowedKeys here...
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
| Core | `fluent-community/app/Services/SmartCodeParser.php:493` | `array (11 items)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/smartcode/user_fields', function ($param1) {
    // Change $param1 here...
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
| Core | `fluent-community/app/Services/SmartCodeParser.php:533` | `[]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/smartcode/user_meta_keys', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

<a id="fluent-community-verified-email-senders"></a>

## `fluent_community/verified_email_senders`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets the sender addresses offered when you configure community emails.

Core fills the list from the sender mappings in FluentSMTP. The list is empty when FluentSMTP is not active. It is a flat list of email addresses, sent to the admin screen as `verified_email_senders`. It only fills the options in the form. Nothing checks it when an email is sent.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$verifiedSenders` | `array` | Email address strings. |

**Return:** `array`. A flat list of email addresses.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:1927` | `$verifiedSenders` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/verified_email_senders', function ($verifiedSenders) {
    // Change $verifiedSenders here...
    return $verifiedSenders;
}, 10, 1);
```

