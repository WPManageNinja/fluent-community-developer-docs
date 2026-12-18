/**
 * Hand-written prose for FluentCommunity hooks, keyed by full hook name.
 *
 * Nothing here is derivable from source — the plugin has no `@since` tags and
 * almost no hook docblocks — so this is the only channel for explaining what a
 * hook is *for*. `scripts/generate-docs.mjs` reads it; a key that matches no
 * extracted hook is reported as a warning on every run, so typos surface.
 *
 * Every field is optional except `summary`. Fill entries in incrementally.
 *
 *   page     explicit category override, beats the file-path and name rules
 *   summary  one sentence: when it fires (actions) / what it filters (filters)
 *   details  longer prose, rendered under the summary
 *   params   [{ name, type, desc }] positional; replaces the guessed table
 *   returns  filters only: what a callback must return
 *   related  other hook names to cross-link
 *   since    version string, only if genuinely known
 */
export const HOOK_NOTES = {
  "fluent_community/comment_email_subject": {
    "summary": "Sets the subject of a comment or reply email.",
    "details": "The `role` says why the member gets the email: `post_author`, `parent_author`, `mentioned` or `thread`. The filter runs once per recipient. Core then turns the subject into one plain line: it strips HTML and replaces line breaks with spaces. If an admin replaced the subject text through `fluent_community/emails/text`, that text is used instead of your value.",
    "related": [
      "fluent_community/post_email_subject"
    ]
  },
  "fluent_community/course_review/replied": {
    "summary": "Fires when a course admin's reply to a review is saved for the first time.",
    "details": "A review holds one reply, so a second save edits that reply and this action does not fire again. The action fires after the course lock is released, so the reply row is written and readable. Deleting a reply fires nothing.",
    "related": [
      "fluent_community/course_review/created",
      "fluent_community/course_review/updated"
    ]
  },
  "fluent_community/default_lesson_email_notification": {
    "summary": "Sets the default subject and message of the email sent when a lesson opens.",
    "details": "The value is an array with `subject` and `message`. Both accept the lesson smart codes. These are defaults only. The lesson email editor starts from them, and Pro fills them in when a lesson email is turned on with an empty subject or body. A lesson with its own saved subject and body keeps them. The shipped message depends on the base plugin. With the shared email layout it is one line, because the email itself adds the lesson button and the sign-off. Without the layout it is the longer text that carries the lesson link.",
    "related": [
      "fluent_community/lesson_smart_codes",
      "fluent_community/default_course_email_notification"
    ]
  },
  "fluent_community/emails/post_attachment_html": {
    "summary": "Sets the attachment block of a post email, for example for a post type that the core emails do not know.",
    "details": "Core builds this block for a poll, files, an image grid, a video, a link preview and a single image or GIF. For any other post the HTML starts empty, and you can build the block here. For an event post, the event card is already at the top of the HTML. Write email-safe markup: tables and inline styles. Escape your own values. The `$url` is a link slot for the post: each recipient's email fills in that recipient's own signed URL. The block is built once per post and shared by every recipient.",
    "related": [
      "fluent_community/emails/post_title"
    ]
  },
  "fluent_community/emails/post_call_to_action": {
    "summary": "Sets the label of the main button in a post email.",
    "details": "Return an empty string to keep the built-in label. Your label applies to every post email, announcements included. For example, an add-on post type can say `RSVP` where the built-in text says `View post`. The filter does not run for an event post, because the event emails set their own label. The label is read once per post, not once per recipient.",
    "related": [
      "fluent_community/emails/post_title",
      "fluent_community/emails/post_attachment_html"
    ]
  },
  "fluent_community/emails/post_preheader": {
    "summary": "Sets the preview line that an inbox shows after the subject of a post email.",
    "details": "The `role` tells you which email core is building: `space`, `mentioned`, `announcement` or `follower`. An add-on post type can put the facts that belong in a preview here. The filter does not run for an event post: core shows the event date there itself. If an admin replaced the preview text through `fluent_community/emails/text`, that text is used instead of your value.",
    "related": [
      "fluent_community/post_email_subject"
    ]
  },
  "fluent_community/emails/post_title": {
    "summary": "Sets the title of a post as the emails show it.",
    "details": "Core uses this title in post email subjects and headings, in comment email subjects and in weekly digest rows. The value starts as the post's own title. For an event post without a title, core has already put the event title in. Any other post without a title gives an empty string, and an add-on post type can supply a title here. Core trims the result before it uses it.",
    "params": [
      {
        "name": "title",
        "type": "string",
        "desc": "The post's own title (or the event title for an event post), `''` when there is none."
      },
      {
        "name": "feed",
        "type": "Feed",
        "desc": "The post the email is about."
      }
    ],
    "related": [
      "fluent_community/emails/post_call_to_action",
      "fluent_community/emails/post_preheader"
    ]
  },
  "fluent_community/emails/registry": {
    "summary": "Lists the emails that use the shared layout, so a module can add its own email or change one that ships.",
    "details": "Each entry is keyed by its registry key. It holds `title` (shown to an administrator), `class` (a `BaseEmail` subclass), `sections` (the section titles the email can show) and `group`. After the filter, core fills in the editor data from the class: parts, lock level, texts, tags and roles. Values an entry already sets are kept. Pro adds `follower_post`, `moderation_report`, `quiz_graded` and `certificate` through this filter. The settings screens and the Pro email editor read this list. An email that is not in the list cannot be edited there.",
    "related": [
      "fluent_community/emails/render",
      "fluent_community/emails/sections"
    ]
  },
  "fluent_community/emails/render": {
    "summary": "Replaces one built-in email with your own subject, HTML and preview text.",
    "details": "The filter runs before the email builds its sections, so it is the cheapest place to take an email over. Return an array with `subject`, `html` and `preview_text` to replace the email. Return `null` to keep the built-in email. If your array has no `subject`, core uses the built-in subject. An empty `html` cancels the email, and nothing is sent. Core replaces the link placeholders that the email offers in your HTML too, for example the post link. Each one is escaped as a URL.",
    "related": [
      "fluent_community/emails/sections",
      "fluent_community/emails/registry"
    ]
  },
  "fluent_community/emails/sections": {
    "summary": "Adds, removes or reorders the sections of a built-in email.",
    "details": "The sections arrive as `[ key => html ]` in display order. The order of the array you return is the order in the email. Core drops a section whose value is an empty string or is not a string. If no section is left, the email is not sent. The registry entry for each email lists the section keys that it ships with.",
    "related": [
      "fluent_community/emails/render",
      "fluent_community/emails/registry"
    ]
  },
  "fluent_community/emails/theme": {
    "summary": "Changes the colours, the font and the spacing of every email that uses the shared layout.",
    "details": "The theme is one flat array of literal CSS values: `ground`, `surface`, `ink`, `muted`, `faint`, `line`, `quote`, `accent`, `accent_ink`, `font`, `radius`, `radius_sm`, `width` and `pad`. The `accent` and `accent_ink` colours come from the portal's primary button colours. Core checks every value you return against its default. A colour must be a hex value. `radius`, `radius_sm` and `pad` must be one or two digits plus `px`. `width` is a plain number from 480 to 800. `font` may hold only letters, digits, spaces, commas, quotes and hyphens. A value that fails its check falls back to its default, so it never reaches the email. Core builds the theme once per request and caches it. The filter therefore runs once, however many emails the request sends.",
    "related": [
      "fluent_community/emails/sections",
      "fluent_community/emails/render"
    ]
  },
  "fluent_community/feed/human_excerpt": {
    "summary": "Filters the short plain-text excerpt of a post.",
    "details": "The excerpt comes from the post title. When the post has no title, it comes from the message. It is cut to `$length` characters (40 by default). Emails, notifications and the moderation lists all read it, so a change here shows in several places.",
    "params": [
      {
        "name": "excerpt",
        "type": "string",
        "desc": "The excerpt that core built."
      },
      {
        "name": "feed",
        "type": "Feed",
        "desc": "The post."
      },
      {
        "name": "length",
        "type": "int",
        "desc": "The requested length in characters."
      }
    ]
  },
  "fluent_community/learndash_migration/create_quiz": {
    "summary": "Creates the quiz lesson for a migrated LearnDash quiz.",
    "details": "Core finds the LearnDash quizzes of a course but builds no quiz itself. So the value starts as `null`, and core skips the lesson. Pro's Quiz module returns a `CourseLesson`, or a `WP_Error` when it cannot map the questions. The filter runs once per quiz, inside the structure run. The destination course and section already exist when it runs.",
    "related": [
      "fluent_community/learndash_migration/skipped",
      "fluent_community/learndash_migration/features"
    ]
  },
  "fluent_community/learndash_migration/features": {
    "summary": "Reports which LearnDash data this site can migrate beyond courses, lessons and students.",
    "details": "The admin screen reads this list and shows one switch per feature. The four flags are `quizzes`, `certificates`, `lesson_drip` and `reviews`, and all are `false` in the free plugin. Pro turns on the ones its own modules provide. It also adds `certificate_templates`, a list of `{id, title}` for the template picker. If you turn a flag on here, also act on it in the matching migration filter. Otherwise the switch does nothing.",
    "related": [
      "fluent_community/learndash_migration/create_quiz",
      "fluent_community/learndash_migration/reviews"
    ]
  },
  "fluent_community/learndash_migration/lesson_drip": {
    "summary": "Stores the drip date of a migrated lesson.",
    "details": "Core reads the LearnDash drip value but stores nothing, so the value starts as `false`. Return `true` when you store it. The `$drip` array has `days` for a structured course and `date` (site-local `Y-m-d H:i:s`) for a scheduled one. Pro's LessonDrip module writes it into the lesson meta.",
    "related": [
      "fluent_community/lesson/patch_meta"
    ]
  },
  "fluent_community/learndash_migration/reviews": {
    "summary": "Copies the reviews of a migrated LearnDash course.",
    "details": "The value starts as `[ 'added' => 0, 'skipped' => [] ]`. A listener returns the same shape with its own numbers. Pro copies the reviews into its course reviews when the course reviews feature is on. The filter runs once per course run, after the last student batch. It runs in the same request as the end of the lesson comment copy, after the comments are done.",
    "related": [
      "fluent_community/learndash_migration/student_migrated"
    ]
  },
  "fluent_community/learndash_migration/skipped": {
    "summary": "Adds to the report of what one migration run left out, as reason => count.",
    "details": "Core counts, by reason, the lessons and quizzes it could not create and the lesson or section drips it could not keep. A listener adds its own reasons, for example the quiz question types that have no match in FluentCommunity. The admin screen shows the counts next to the course. The filter runs once per structure run, in the batch that finishes it.",
    "related": [
      "fluent_community/learndash_migration/create_quiz"
    ]
  },
  "fluent_community/learndash_migration/structure_migrated": {
    "summary": "Fires after the structure of a LearnDash course is migrated, on a first run and on a rerun.",
    "details": "`$map` holds the IDs of what was created or matched: `course`, `sections` and `items`. `$options` holds the switches the admin sent, so a listener can see which features the run asked for. Pro sets up the course certificate here.",
    "related": [
      "fluent_community/learndash_migration/student_migrated",
      "fluent_community/learndash_migration/features"
    ]
  },
  "fluent_community/learndash_migration/student_migrated": {
    "summary": "Fires after one student's enrolment and progress are migrated, on a first run and on a rerun.",
    "details": "The action fires once per student, inside a time-limited batch, so keep the listener cheap. `$completedAt` is a Unix timestamp, or `0` when the student has not completed the course. Pro copies the quiz results and issues the certificate here.",
    "related": [
      "fluent_community/learndash_migration/structure_migrated",
      "fluent_community/learndash_migration/reviews"
    ]
  },
  "fluent_community/lesson/patch_meta": {
    "summary": "Lets an add-on validate and save its own lesson meta keys when the course editor patches a lesson.",
    "details": "The filter runs on the lesson PATCH endpoint, and only when the request sends a non-empty `meta` array. Core applies no key itself. The lesson's current meta arrives as `$meta`, and the keys from the request arrive raw as `$input`. The listener that owns a key validates it, sanitizes it and writes it into the array it returns. A sent key that no listener claims is not saved. Return a `WP_Error` to reject the whole request with its messages. If no callback is attached at all, the endpoint refuses the meta and asks for an up-to-date Pro. Pro's lesson drip stores its lesson release date here (priority 10), and Pro's lesson email stores its email keys (priority 11).",
    "related": [
      "fluent_community/course/lesson_access_info"
    ]
  },
  "fluent_community/lesson_smart_codes": {
    "summary": "Lists the smart codes that the lesson email editor offers, as code to label.",
    "details": "The shipped codes are `{{lesson.title}}`, `{{lesson.url}}`, `{{section.title}}`, `{{course.title}}`, `{{user.display_name}}`, `{{community.name}}` and `{{community.name_with_url}}`. The list drives the editor only. The editor offers a code you add here to the author. Also parse that code where the email text is rendered, or it reaches the member as literal text.",
    "related": [
      "fluent_community/default_lesson_email_notification",
      "fluent_community/course_smart_codes"
    ]
  },
  "fluent_community/post_email_subject": {
    "summary": "Sets the subject of a new post email or an announcement email.",
    "details": "The `role` says which email this is: `space`, `mentioned`, `announcement` or `follower`. The filter runs once per recipient, so the subject can carry the recipient's name. Core then turns the subject into one plain line: it strips HTML and replaces line breaks with spaces. If an admin replaced the subject text through `fluent_community/emails/text`, that text is used instead of your value.",
    "related": [
      "fluent_community/comment_email_subject",
      "fluent_community/emails/post_preheader"
    ]
  },
  "fluent_community/pro/use_email_layout": {
    "summary": "Makes Pro send its older emails on a site that has the shared email layout.",
    "details": "Pro can run on an older base plugin that has no `app/Services/Emails`. Every Pro sender therefore asks whether the shared layout is there. Return `false` to send the older emails even when the layout exists. Returning `true` on a base plugin without the layout does nothing, because the layout must exist.",
    "related": [
      "fluent_community/emails/registry"
    ]
  },
  "fluent_community/text_emoticons": {
    "summary": "Turns the conversion of typed text emoticons into emoji in the portal on or off.",
    "details": "The default follows the emoji module: the conversion is on when the module is on. The portal gets the value in `portal_vars`. It reads the value once when it boots, not per message.",
    "params": [
      {
        "name": "enabled",
        "type": "bool",
        "desc": "Whether the emoji module is on."
      }
    ]
  },
  "fluent_community/webhooks/can_manage": {
    "summary": "Decides who may manage the incoming webhooks.",
    "details": "The default is the WordPress `create_users` capability, which means an administrator on a single site. The filter decides whether the incoming webhooks item shows in the settings menu. The webhook endpoints also check it, but they require a site admin (`Helper::isSiteAdmin()`) as well. So returning `true` does not open the endpoints to anyone else.",
    "params": [
      {
        "name": "canManage",
        "type": "bool",
        "desc": "Whether the current user has `create_users`."
      }
    ]
  },
  "fluent_community/{contentType}_report_added_async": {
    "summary": "Schedules the two report notification tasks from one call site.",
    "details": "Pro's moderation handler schedules this with `as_schedule_single_action()` and builds the name from the report's `content_type`. The name is a placeholder. It only ever becomes `fluent_community/comment_report_added_async` or `fluent_community/post_report_added_async`, so hook one of those two. The handler queues the task to run at once, with the report ID and a starting user ID of 0.",
    "params": [
      {
        "name": "reportId",
        "type": "int",
        "desc": "ID of the moderation record."
      },
      {
        "name": "lastUserId",
        "type": "int",
        "desc": "The user ID to resume after. `0` on the first run."
      }
    ],
    "related": [
      "fluent_community/post_report_added_async",
      "fluent_community/comment_report_added_async"
    ]
  },
  "fluent_community/activities_api_response": {
    "summary": "Filters the response of the recent-activity listing.",
    "details": "The method applies this filter in two places, with slightly different payloads. The global and profile listing returns early; it adds `pinned_posts` only when no member is selected. The space listing adds `pinned_posts` when the request sends `with_pins`, and `pending_count` when it sends `with_pending_count`. Both payloads always carry `activities`, `after_contents` and `before_contents`. The query keeps only the newest row per post and action, so the list is shorter than the raw activity table.",
    "params": [
      {
        "name": "returnData",
        "type": "array",
        "desc": "The response payload: `activities`, `after_contents`, `before_contents`, and sometimes `pinned_posts` and `pending_count`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "All request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/pinned_posts_api_response",
      "fluent_community/activity/after_contents"
    ]
  },
  "fluent_community/activity/after_contents": {
    "summary": "Filters the HTML shown below the activity list on the global activity feed.",
    "details": "This is one of three variants, and only one runs per request. This one runs only when the request has neither a space nor a member in scope; `..._space` and `..._user` run otherwise. The default is an empty string. The portal receives the value as `after_contents` and renders it with `v-html`, so the callback must return HTML, not print it. Escape the HTML yourself.",
    "params": [
      {
        "name": "afterContent",
        "type": "string",
        "desc": "HTML to show below the activity list. Empty by default."
      },
      {
        "name": "context",
        "type": "array",
        "desc": "The request `context` array. On this variant it has no `space_id` and no `user_id`."
      }
    ],
    "returns": "`string`: HTML. FluentCommunity does not sanitise it for you.",
    "related": [
      "fluent_community/activity/before_contents",
      "fluent_community/activity/after_contents_space"
    ]
  },
  "fluent_community/activity/after_contents_space": {
    "summary": "Filters the HTML shown below the activity list on a space page.",
    "details": "This variant replaces `fluent_community/activity/after_contents` when the request context has a `space_id`. The controller checks the space first, so this variant also wins when the request has both a space and a member. The second argument is the space ID, already cast to an integer.",
    "params": [
      {
        "name": "afterContent",
        "type": "string",
        "desc": "HTML to show below the activity list. Empty by default."
      },
      {
        "name": "spaceId",
        "type": "int",
        "desc": "The space in scope."
      },
      {
        "name": "context",
        "type": "array",
        "desc": "The request `context` array."
      }
    ],
    "returns": "`string`: HTML. FluentCommunity does not sanitise it for you.",
    "related": [
      "fluent_community/activity/before_contents_space",
      "fluent_community/activity/after_contents"
    ]
  },
  "fluent_community/activity/after_contents_user": {
    "summary": "Filters the HTML shown below the activity list on a member profile.",
    "details": "This variant runs only when the request context has a `user_id` and no `space_id`.",
    "params": [
      {
        "name": "afterContent",
        "type": "string",
        "desc": "HTML to show below the activity list. Empty by default."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "The member in scope."
      },
      {
        "name": "context",
        "type": "array",
        "desc": "The request `context` array."
      }
    ],
    "returns": "`string`: HTML. FluentCommunity does not sanitise it for you.",
    "related": [
      "fluent_community/activity/before_contents_user"
    ]
  },
  "fluent_community/activity/before_contents": {
    "summary": "Filters the HTML shown above the activity list on the global activity feed.",
    "details": "This is the pair of `fluent_community/activity/after_contents`. The controller resolves it in the same `else` branch and returns it to the portal as `before_contents`. Both filters run on every activity request, so keep the callback cheap.",
    "params": [
      {
        "name": "beforeContent",
        "type": "string",
        "desc": "HTML to show above the activity list. Empty by default."
      },
      {
        "name": "context",
        "type": "array",
        "desc": "The request `context` array."
      }
    ],
    "returns": "`string`: HTML. FluentCommunity does not sanitise it for you.",
    "related": [
      "fluent_community/activity/after_contents"
    ]
  },
  "fluent_community/activity/before_contents_space": {
    "summary": "Filters the HTML shown above the activity list on a space page.",
    "details": "This is the space variant of `fluent_community/activity/before_contents`. It wins over the global and member variants whenever the request context has a `space_id`.",
    "params": [
      {
        "name": "beforeContent",
        "type": "string",
        "desc": "HTML to show above the activity list. Empty by default."
      },
      {
        "name": "spaceId",
        "type": "int",
        "desc": "The space in scope."
      },
      {
        "name": "context",
        "type": "array",
        "desc": "The request `context` array."
      }
    ],
    "returns": "`string`: HTML. FluentCommunity does not sanitise it for you.",
    "related": [
      "fluent_community/activity/after_contents_space"
    ]
  },
  "fluent_community/activity/before_contents_user": {
    "summary": "Filters the HTML shown above the activity list on a member profile.",
    "details": "This is the member variant of `fluent_community/activity/before_contents`. It runs only when the request context has a `user_id` and no `space_id`.",
    "params": [
      {
        "name": "beforeContent",
        "type": "string",
        "desc": "HTML to show above the activity list. Empty by default."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "The member in scope."
      },
      {
        "name": "context",
        "type": "array",
        "desc": "The request `context` array."
      }
    ],
    "returns": "`string`: HTML. FluentCommunity does not sanitise it for you.",
    "related": [
      "fluent_community/activity/after_contents_user"
    ]
  },
  "fluent_community/admin_course_comments_api_response": {
    "summary": "Filters the comment list on the course admin screen.",
    "details": "The list holds comments on posts in this course, which are its lessons, newest first and paginated. Each comment has its post and author profile loaded. The handler hides `user_email` on the user relation and sets `comments_open` from the post's comment settings. It sets `liked` on comments the current user has reacted to.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "One key, `comments`, which holds the paginated comments."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body."
  },
  "fluent_community/admin_course_exportable_students_api_response": {
    "summary": "Filters the whole course student export after every row is built.",
    "details": "It runs once, after `fluent_community/course/exportable_student_row` has run for each student.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The response payload. Its `students` key holds the list of rows."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      },
      {
        "name": "courseId",
        "type": "int",
        "desc": "The course the export was requested for."
      }
    ],
    "returns": "The export payload array.",
    "related": [
      "fluent_community/course/exportable_student_row"
    ]
  },
  "fluent_community/admin_course_lesson_api_response": {
    "summary": "Filters one lesson as the course editor receives it.",
    "details": "The lesson comes with its `topic` and `course` relations loaded. Its meta is not redacted, because this is the editing view. `fluent_community/lesson/get_public_meta` does not run on this path.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "One key, `lesson`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/course_lesson_api_response"
    ]
  },
  "fluent_community/admin_course_lessons_api_response": {
    "summary": "Filters the lesson list that the course editor receives.",
    "details": "The lessons are ordered by `priority`, then by ID. A `topic_id` request parameter narrows the list to one section. Every status is included, so drafts and archived lessons are in the list. The lessons are raw models: the student-facing formatting and meta redaction do not apply.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "One key, `lessons`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/admin_course_lesson_api_response"
    ]
  },
  "fluent_community/admin_course_non_members_api_response": {
    "summary": "Filters the list of users who can be enrolled in a course.",
    "details": "This list feeds the add-student picker. It holds users who have no membership row in the course. `user_email` is selected only when the current user has the `list_users` capability, so do not assume it is present. Without that capability, the search covers only users with an active community profile. The result is paginated at 100 per page.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "One key, `users`, which holds paginated user models."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/admin_course_students_api_response"
    ]
  },
  "fluent_community/admin_course_other_instructors_api_response": {
    "summary": "Filters the candidate list for adding a co-instructor to a course.",
    "details": "The handler searches WordPress users by display name and returns at most 100 rows. It does not filter by role or by any existing course role. Despite the name, the list is not limited to people who already teach a course. A viewer with the `list_users` capability also searches by email and gets `user_email` in each row. Without that capability, only users with an active community profile are listed.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "One key, `instructors`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/admin_course_non_members_api_response"
    ]
  },
  "fluent_community/admin_course_section_api_response": {
    "summary": "Filters one section, with its lessons, as the course editor receives it.",
    "details": "The handler looks the section up by course and ID together, so it cannot fetch a section from another course. It loads every lesson, whatever its status. The payload key is `topic`, because sections are `CourseTopic` models internally.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "One key, `topic`, which holds the section and its lessons."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/admin_course_sections_api_response"
    ]
  },
  "fluent_community/admin_course_sections_api_response": {
    "summary": "Filters the section list that the course editor receives.",
    "details": "The `conditions` request parameter decides what is loaded. With `only_published` in `conditions`, only published sections and their published lessons come back. With `conditions` empty, every section comes back with every lesson, drafts included. With any other `conditions` value, no lessons are loaded. `lockscreen` is added only when the request sets `with_lock_screen`.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "`sections`, each with its `lessons` when they were loaded, and `lockscreen` when requested."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/admin_course_section_api_response"
    ]
  },
  "fluent_community/admin_course_students_api_response": {
    "summary": "Filters the enrolled-student list on the course admin screen.",
    "details": "Only rows whose membership role is `student` are joined in, so course admins and instructors do not appear. Each profile is limited to the public XProfile fields. Each also has a `progress` percentage, read for the whole page in one bulk query. Before the query runs, the handler checks `sort_by` and `sort_dir` against fixed lists and falls back to defaults.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "One key, `students`, which holds paginated profiles."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/admin_course_non_members_api_response"
    ]
  },
  "fluent_community/admin_courses_api_response": {
    "summary": "Filters the paginated course list on the admin courses screen.",
    "details": "Each course has `students_count`, `sectionsCount`, `lessonsCount` and its owner. A course without a cover photo gets a placeholder image. Drafts are included. The `status` and `sort_by` request parameters are already applied to the query. `course_categories` is filled only when the request sets `with_categories`.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "`courses` (paginated) and `course_categories`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/course_info"
    ]
  },
  "fluent_community/after_header_logo": {
    "summary": "Prints inside the header's left group, right after the logo link.",
    "details": "It pairs with `fluent_community/before_header_logo`. Both run in the same `.top_menu_left` container and receive the same argument. Nothing in core or Pro listens, so you can use it for a badge or a second brand mark.",
    "params": [
      {
        "name": "auth",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The current member's profile, or `null` for a guest."
      }
    ],
    "related": [
      "fluent_community/before_header_logo"
    ]
  },
  "fluent_community/after_header_menu": {
    "summary": "Prints in the centre group of the header, after the main navigation list.",
    "details": "The logo hooks receive the profile; this hook receives the render context. On admin routes, core prints the \"Portal Settings\" heading here. The same code empties the main menu through `fluent_community/header_vars`, so the heading replaces the menu. The template prints the `<nav>` only when there are menu items. With an empty menu, your output is the only content of the centre group.",
    "params": [
      {
        "name": "context",
        "type": "string",
        "desc": "Render context: `headless`, `wp`, or `block_editor`."
      }
    ],
    "related": [
      "fluent_community/header_vars",
      "fluent_community/main_menu_items"
    ]
  },
  "fluent_community/after_header_right_menu_items": {
    "summary": "Prints as the last item of the header's right-hand menu list, after the account menu or login button.",
    "details": "Print `<li>` elements. Core also uses this hook to check the render order. The sidebar footer calls `did_action()` on it to see if the header has already rendered. If it has not, the sidebar uses a different layout. So if you fire this hook yourself, the sidebar renders differently.",
    "params": [
      {
        "name": "auth",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The current member's profile, or `null` for a guest."
      }
    ],
    "related": [
      "fluent_community/before_header_right_menu_items",
      "fluent_community/after_portal_sidebar"
    ]
  },
  "fluent_community/after_portal_sidebar": {
    "summary": "Prints at the very bottom of the sidebar column, after the SPA mount point.",
    "details": "Core attaches the sidebar footer here. The footer holds the upgrade or wp-admin shortcut, the settings cog and the \"Powered by\" line. Core prints it only when the header has already rendered, which it checks with `did_action('fluent_community/after_header_right_menu_items')`. If the header has not rendered, the core callback prints nothing here. Instead, for site admins, it adds a settings cog to `fluent_community/before_header_menu_items`. The hook does not fire in the `ajax` context.",
    "params": [
      {
        "name": "context",
        "type": "string",
        "desc": "Render context: `headless`, `wp`, or `block_editor`."
      }
    ],
    "related": [
      "fluent_community/after_sidebar_wrap",
      "fluent_community/after_header_right_menu_items"
    ]
  },
  "fluent_community/after_registration_form": {
    "summary": "Prints at the bottom of the signup card, below the \"Already have an account?\" link.",
    "details": "It fires from `app/Views/auth/user_invitation.php`. That template renders both plain signup and signup that accepts an invitation. The hook does not run on the login or password-reset forms. It takes no arguments, and nothing in core or Pro listens.",
    "related": [
      "fluent_community/before_registration_form"
    ]
  },
  "fluent_community/after_sidebar_wrap": {
    "summary": "Prints right after the `#fcom_sidebar_wrap` element closes, before the mobile menu mount point.",
    "details": "It pairs with `fluent_community/before_sidebar_wrap` and is also skipped in the `ajax` context. Three things render in order at the foot of the sidebar. First this hook, then the empty `#fcom_menu_sidebar` div that the SPA mounts into, then `fluent_community/after_portal_sidebar`.",
    "params": [
      {
        "name": "context",
        "type": "string",
        "desc": "Render context: `headless`, `wp`, or `block_editor`."
      }
    ],
    "related": [
      "fluent_community/before_sidebar_wrap",
      "fluent_community/after_portal_sidebar"
    ]
  },
  "fluent_community/after_sync_bp_users": {
    "summary": "Fires after a batch of BuddyPress users is migrated into FluentCommunity.",
    "details": "There are two call sites: the WP-CLI migrator and the admin migration screen. Both fire once per batch, not once per migration. The migration repeats batches until every user is done, so expect many calls. `BPMigratorHelper::syncUser()` has already created the profiles. Pro uses this action to copy BuddyPress follower relationships.",
    "params": [
      {
        "name": "users",
        "type": "\\FluentCommunity\\Framework\\Database\\Orm\\Collection",
        "desc": "The `User` models synced in this batch."
      }
    ]
  },
  "fluent_community/all_courses_api_response": {
    "summary": "Filters a paginated course list in which each course carries its full detail payload.",
    "details": "Unlike the directory listing, each entry has been through `CourseController::processCourse()`. Sections, lessons and per-lesson access decisions are already resolved, so this response is expensive. For the same reason, `fluent_community/course/processed` runs once per course before this filter. The list holds published courses, plus a course creator's own courses. A viewer who is not a community moderator sees only public and private courses, plus courses they study in or created. `total` is the count before pagination.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "`courses` (fully processed) and `total`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/courses_api_response",
      "fluent_community/course/processed"
    ]
  },
  "fluent_community/all_space_courses_api_response": {
    "summary": "Filters the flat list of every space and course that admin pickers use.",
    "details": "The handler queries without global scopes and without any privacy or membership filter. Secret spaces and unpublished courses are therefore included, which is why the endpoint requires a site admin. The rows are ordered by `serial`. The admin space and course selector loads this list.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "One key, `all_spaces`, which holds every `community` and `course` row."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body."
  },
  "fluent_community/all_spaces_api_response": {
    "summary": "Filters the paged response of the all-spaces endpoint.",
    "details": "This endpoint differs from the ones behind `fluent_community/spaces_api_response`. It lists the spaces a viewer can see, joined or not. A viewer who is not a community moderator sees public and private spaces, plus any secret space they are an active member of. Core sets the member count to zero for spaces that hide it from people who cannot view members. Each space has already been through `formatSpaceData()` and `fluent_community/space`.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload with a paged `spaces` block."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/spaces_api_response",
      "fluent_community/space"
    ]
  },
  "fluent_community/allow_auto_login_by_url": {
    "summary": "Filters whether a signed URL logs its recipient in automatically.",
    "details": "Email links such as notification, digest and email preference links use signed URLs. A signed URL carries the portal action key set to `signed_url` and an `fcom_url_hash` token. The action key is `fcom_action` unless the site configures another key. The token resolves to a user and expires after two days. The filter runs only when no user is logged in and the token resolves to a user. By default it refuses users who can `delete_pages`, such as editors and administrators. This stops a forwarded email from handing over a privileged session. If you return `true` for every user, you remove that protection. The handler then redirects the visitor to the same URL without the action key and the token. This happens whether or not the login happened.",
    "params": [
      {
        "name": "willAutoLogin",
        "type": "bool",
        "desc": "Whether to log the user in. `false` for users who can `delete_pages`."
      },
      {
        "name": "targetUser",
        "type": "\\WP_User",
        "desc": "The user the signed URL resolved to."
      }
    ],
    "returns": "`bool`. The handler checks it for truthiness.",
    "related": [
      "fluent_community/portal_action_{action}"
    ]
  },
  "fluent_community/allowed_block_types": {
    "summary": "Filters which block types the block editor allows for lessons, lock screens and pages.",
    "details": "The list is an allowlist. A block that is not named is unavailable, even if it is registered. So third-party blocks must be added here to appear in the inserter. Removing a type hides it from the inserter, but lessons that already contain it keep it. The list becomes the `allowedBlockTypes` key of the object that `fluent_community/block_editor_settings` filters. So that hook can override this one. The MCP block guide reads the same list.",
    "params": [
      {
        "name": "blockTypes",
        "type": "array",
        "desc": "Flat list of block names such as `core/paragraph`, `core/image`, `core/embed`."
      }
    ],
    "returns": "`array`: a flat list of block names.",
    "related": [
      "fluent_community/block_editor_settings"
    ]
  },
  "fluent_community/allowed_html_tags": {
    "summary": "Filters the `wp_kses` tag allowlist used for embed and rich media HTML.",
    "details": "The base list is `wp_kses_allowed_html('post')` plus a narrow `iframe` entry. The call site documents two omissions on purpose. There is no `<style>` element, because kses never filters the text inside one. There is no `srcdoc` attribute on iframes, because a `srcdoc` iframe without a sandbox is same-origin with the portal. If you add either back, anyone who can write embed markup can inject script or CSS.",
    "params": [
      {
        "name": "tags",
        "type": "array",
        "desc": "The kses allowlist: tag names mapped to allowed attribute maps."
      }
    ],
    "returns": "`array`: a kses allowlist. It goes straight to `wp_kses()`, so keep the nested shape."
  },
  "fluent_community/app_route_paths": {
    "summary": "Filters the first URL segments that count as portal routes.",
    "details": "Routing uses this list only when the portal is mounted at the site root. With a portal slug, the rewrite rules do the matching. On a root install, a segment missing from the list returns the theme's 404 instead of loading the SPA. So a segment you add through `fluent_community/rendering_path_ssr_{pathParts}` usually needs to be added here too. The FluentCart checkout does this. Core also uses the list to reserve names: an auth path slug or the FluentEvent route slug cannot take a listed segment. On root-mounted installs, the list also reaches the front end as `portal_vars.portal_paths`.",
    "params": [
      {
        "name": "paths",
        "type": "array",
        "desc": "Flat list of first-segment slugs such as `members`, `courses`, `u`, `post`, `admin`."
      }
    ],
    "returns": "`array`: a flat, non-associative list of segments. On a root install, removing a default segment makes that portal section unreachable.",
    "related": [
      "fluent_community/rendering_path_ssr_{pathParts}",
      "fluent_community/portal_supported_query_params"
    ]
  },
  "fluent_community/app_vars_api_response": {
    "summary": "Filters the response of the endpoint the SPA uses to refresh its bootstrap data without a page reload.",
    "details": "The `appVars` key is a fresh run of `PortalHandler::appVars()`. It is the same payload as `fluent_community/portal_vars`, but the controller removes the `rest` key. Anything you add through `fluent_community/portal_vars` is already here. Use this filter only for keys that should exist on the refresh path but not in the first page render.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "`appVars` and `menu_links_groups`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/portal_vars",
      "fluent_community/sidebar_menu_html_api_response"
    ]
  },
  "fluent_com_editor/asset_listed_slugs": {
    "summary": "Filters the URL fragments that exempt a script from the lesson editor's no-conflict mode.",
    "details": "This filter affects scripts only. Stylesheets use the hook with the other prefix, `fluent_community/asset_listed_slugs`, so this one does nothing for CSS. Core joins the list into a regular expression and matches it against every enqueued script URL under the plugins and themes directories. Core dequeues any script that does not match and forces its `script_loader_src` to `false`. Core appends `\\/fluent-community(-pro)?\\/` after the filter, so you cannot remove it.",
    "params": [
      {
        "name": "approvedSlugs",
        "type": "array",
        "desc": "Regular-expression fragments matched against script URLs, for example `\\/gutenberg\\/`."
      }
    ],
    "returns": "`array`: fragments that core deduplicates and joins with `|` into one pattern. So each entry must be regex-safe.",
    "related": [
      "fluent_com_editor/skip_no_conflict",
      "fluent_community/asset_listed_slugs"
    ]
  },
  "fluent_com_editor/skip_no_conflict": {
    "summary": "Filters whether the lesson editor's no-conflict sweep runs at all.",
    "details": "Return `true`, and core registers neither the script pass nor the stylesheet pass. Every third-party asset then stays enqueued on the editor screen. This is the wider of the two escape hatches. `fluent_community/skip_no_conflict` spares only stylesheets, and it never runs when this filter returns `true`. This hook keeps the old `fluent_com_editor/` prefix; the stylesheet-only hook uses `fluent_community/`.",
    "params": [
      {
        "name": "isSkip",
        "type": "bool",
        "desc": "Whether to leave every third-party script and stylesheet enqueued. `false` by default."
      }
    ],
    "returns": "`bool`: core checks it for truthiness.",
    "related": [
      "fluent_com_editor/asset_listed_slugs",
      "fluent_community/skip_no_conflict"
    ]
  },
  "fluent_community/asset_listed_slugs": {
    "summary": "Filters the URL fragments that exempt a stylesheet from the lesson editor's no-conflict mode.",
    "details": "This filter affects stylesheets only. Core joins the list into a regular expression and matches it against every enqueued stylesheet URL under the plugins and themes directories. Core dequeues any stylesheet that does not match, so third-party CSS cannot break the editor. Core appends `\\/fluent-community(-pro)?\\/` after the filter, so you cannot remove it. The plugin's own stylesheets and Pro's always stay. Scripts use the hook with the other prefix, `fluent_com_editor/asset_listed_slugs`. This one does nothing for JavaScript.",
    "params": [
      {
        "name": "approvedSlugs",
        "type": "array",
        "desc": "Regular-expression fragments matched against stylesheet URLs, for example `\\/gutenberg\\/`."
      }
    ],
    "returns": "`array`: fragments that core deduplicates and joins with `|` into one pattern. So each entry must be regex-safe.",
    "related": [
      "fluent_community/skip_no_conflict"
    ]
  },
  "fluent_community/autg/password_confirmation": {
    "summary": "Filters whether the registration form asks for the password twice, under a deprecated misspelled name.",
    "details": "Core still runs it through `apply_filters_deprecated()`, deprecated since 2.7.8. A callback still runs, but WordPress raises a deprecation notice when `WP_DEBUG` is on. Its return value becomes the input of the correctly spelled filter `fluent_community/auth/password_confirmation`, which has the final say. Move your callbacks to that filter.",
    "params": [
      {
        "name": "isRequired",
        "type": "bool",
        "desc": "Whether password confirmation is required. `true` by default."
      }
    ],
    "returns": "`bool`. Core passes it on as the default for `fluent_community/auth/password_confirmation`.",
    "related": [
      "fluent_community/auth/password_confirmation"
    ]
  },
  "fluent_community/auth/after_login_redirect_url": {
    "summary": "Filters where a member goes after logging in through the community auth page.",
    "details": "Two call sites reach different login flows. The first is the plugin's own AJAX login handler, which runs only when FluentAuth is not available. The second is a callback on `fluent_auth/login_redirect_url`, which runs only when the request carries `is_fcom_auth` and `fcom_redirect`. Logins anywhere else on the site never reach this filter. The AJAX handler also fires it for a user who is already logged in. Core validates a `redirect_to` or `fcom_redirect` value with `wp_validate_redirect()` against the portal base before the filter runs. On the AJAX path, an invitation can replace the value first through `fluent_community/auth/after_login_with_invitation`. Core does not validate your return value again on the AJAX path. It sends the URL to the browser as it is.",
    "params": [
      {
        "name": "redirectUrl",
        "type": "string",
        "desc": "The resolved destination. The portal base URL by default."
      },
      {
        "name": "user",
        "type": "\\WP_User",
        "desc": "The user who logged in."
      }
    ],
    "returns": "`string`. An absolute URL.",
    "related": [
      "fluent_community/auth/after_signup_redirect_url",
      "fluent_community/auth/after_login_with_invitation"
    ]
  },
  "fluent_community/auth/after_login_with_invitation": {
    "summary": "Filters where a member goes after logging in with an invitation token on the request.",
    "details": "Core's callback does the real work. It validates the token and syncs the member's profile. It adds the user to the invited space as `student` for a course or `member` otherwise. For an email invitation it marks the invitation `accepted`. For a link invitation it counts one more use when the user is new to the space. It returns the space permalink, or the portal base URL when the invitation has no space. An invalid token returns a `WP_Error`. The login handler uses the result only when it is truthy and not a `WP_Error`. If you return `null`, the normal redirect stays. This filter runs before `fluent_community/auth/after_login_redirect_url`. That filter receives the resulting URL and can still change it.",
    "params": [
      {
        "name": "redirectUrl",
        "type": "mixed",
        "desc": "`null` on entry."
      },
      {
        "name": "user",
        "type": "\\WP_User",
        "desc": "The user who just logged in."
      },
      {
        "name": "invitationToken",
        "type": "string",
        "desc": "The submitted invitation token."
      }
    ],
    "returns": "`string`. A URL, or `null` or a `WP_Error` to keep the default redirect.",
    "related": [
      "fluent_community/auth/after_login_redirect_url",
      "fluent_community/auth/invitation"
    ]
  },
  "fluent_community/auth/after_signup_redirect_url": {
    "summary": "Filters where a new member goes after completing registration.",
    "details": "Core attaches the invitation handler here. When the request carries a valid `invitation_token` and the emails match, the handler adds the new account to the invited space and returns the space permalink. It marks an email invitation `accepted`, and counts one more use for a link invitation. The third argument is the raw `$_REQUEST` array, not sanitized. When a user who is already logged in posts the signup form, core removes `invitation_token` from it, so that request cannot accept an invitation. When the new user can access the portal, the front end receives the URL twice: as `redirect_url` and inside the success HTML. When the user cannot access the portal, the response does not use the URL.",
    "params": [
      {
        "name": "redirectUrl",
        "type": "string",
        "desc": "The destination: the portal base URL or a validated `redirect_to`."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The newly registered user. Core syncs the profile first when the user can access the portal."
      },
      {
        "name": "postedData",
        "type": "array",
        "desc": "The raw `$_REQUEST` payload, including `invitation_token` when present."
      }
    ],
    "returns": "`string`. An absolute URL.",
    "related": [
      "fluent_community/auth/after_login_redirect_url"
    ]
  },
  "fluent_community/auth/before_auth_page_process": {
    "summary": "Fires on the auth page after the redirect shortcuts run and before the plugin picks a form.",
    "details": "When it runs, a signed-in visitor without an invitation has already been redirected away. A signed-in visitor who is already in the invited space has been sent to that space. A one-click accept of a personal email invitation has been handled. The page can still redirect after this hook: to the WordPress lost-password page when FluentAuth is not available, or to a custom signup URL. This is the earliest place to stop the auth page with your own redirect and `exit()`. Both arguments can be empty. `$currentUserId` is `0` for a guest. `$invitation` is `null` unless a valid `invitation_token` was supplied.",
    "params": [
      {
        "name": "currentUserId",
        "type": "int",
        "desc": "The signed-in user ID, or `0`."
      },
      {
        "name": "invitation",
        "type": "\\FluentCommunity\\Modules\\Auth\\Classes\\Invitation",
        "desc": "The resolved invitation, still valid, or `null`."
      }
    ],
    "related": [
      "fluent_community/auth/pre_content",
      "fluent_community/auth/invitation"
    ]
  },
  "fluent_community/auth/disable_rate_limit": {
    "summary": "Filters whether to skip the login and signup rate limit for this request.",
    "details": "The limit is ten attempts per IP address per five minutes. A transient stores the counter, and the login and registration endpoints share it. If you return `true`, the handler skips the check and does not count the attempt, so the request also does not count toward a later limit. The filter receives nothing about the request. To scope the exemption, inspect `$_SERVER` or the request yourself.",
    "params": [
      {
        "name": "disabled",
        "type": "bool",
        "desc": "Whether to skip rate limiting. `false` by default."
      }
    ],
    "returns": "`bool`. The handler checks it for truthiness."
  },
  "fluent_community/auth/invitation": {
    "summary": "Filters the invitation record that an invitation token in the auth page URL resolves to.",
    "details": "The value starts as `null`. Core's `InvitationHandler` returns the matching row with status `pending` or `active`. The auth page calls `isValid()` on the result right away and drops anything that fails. It then reads `message` (the invited email), `post_id` (the space) and `message_rendered` (the token) from it. This filter only resolves the token for the auth page. The signup endpoint and the invitation accept handlers query the `Invitation` model directly. Records from your own storage therefore do not work end to end.",
    "params": [
      {
        "name": "invitation",
        "type": "mixed",
        "desc": "The resolved invitation. `null` before core answers."
      },
      {
        "name": "token",
        "type": "string",
        "desc": "The raw `invitation_token` query parameter."
      }
    ],
    "returns": "`\\FluentCommunity\\Modules\\Auth\\Classes\\Invitation` or `null`. Return an object with an `isValid()` method, or `null` for an unknown token.",
    "related": [
      "fluent_community/auth/show_invitation_for_user",
      "fluent_community/auth/after_login_with_invitation"
    ]
  },
  "fluent_community/auth/login_fields": {
    "summary": "Filters the login field definitions shown on the admin auth settings screen.",
    "details": "Core calls this filter only when it builds the admin auth settings. The result goes into `login.form.fields` before `fluent_community/get_auth_settings` runs. No login form renders these fields. The built-in login form uses the WordPress login form markup, and FluentAuth renders its own shortcode form. The AJAX login handler validates `log` and `pwd` directly.",
    "params": [
      {
        "name": "fields",
        "type": "array",
        "desc": "Field definitions keyed by name: `username` and `password`."
      }
    ],
    "returns": "`array`. The field map.",
    "related": [
      "fluent_community/auth/signup_fields"
    ]
  },
  "fluent_community/auth/login_url": {
    "summary": "Filters the auth page URL that the portal's login and signup links point to.",
    "details": "It wraps `Helper::getAuthUrl()`. That returns the administrator's custom auth URL when the custom auth form type is set, and the built-in auth page otherwise. The result feeds the header login button and the `auth_url` portal variable. It also feeds the logged-out redirect when the `auth_url` setting is empty or points into the portal. It changes where visitors go, not which pages are protected. `Helper::isPublicAccessible()` controls that. If you point it back into the portal, you risk a redirect loop. Core guards against a loop only for the stored `auth_url` setting, not for this filter.",
    "params": [
      {
        "name": "authUrl",
        "type": "string",
        "desc": "The resolved auth page URL."
      }
    ],
    "returns": "`string`. An absolute URL.",
    "related": [
      "fluent_community/portal/not_logged_in",
      "fluent_community/auth/lost_password_url"
    ]
  },
  "fluent_community/auth/lost_password_url": {
    "summary": "Filters the \"Lost your password?\" link on the community login form.",
    "details": "Core calls this filter only on the login screen that FluentAuth renders. In that case the default is the reset password form on the community auth page. That is the readable `reset_password` path on the built-in auth page, or the custom auth URL with `form=reset_password`. Without FluentAuth the helper would return `wp_lostpassword_url()` with a redirect back. The FluentAuth URL carries no redirect. The native login template prints `wp_lostpassword_url()` directly and does not use this filter.",
    "params": [
      {
        "name": "url",
        "type": "string",
        "desc": "The reset password URL for the current configuration."
      }
    ],
    "returns": "`string`. An absolute URL.",
    "related": [
      "fluent_community/auth/login_url"
    ]
  },
  "fluent_community/auth/password_confirmation": {
    "summary": "Filters whether the registration form asks for the password twice.",
    "details": "If you return `false`, core removes the `conf_password` field from the form. The signup handler also drops the matching rule from the `password` validation, so the form and the validation stay in step. The value passed in is the result of the deprecated `fluent_community/autg/password_confirmation` filter, which still runs first.",
    "params": [
      {
        "name": "isRequired",
        "type": "bool",
        "desc": "Whether confirmation is required. `true` by default."
      }
    ],
    "returns": "`bool`. Core checks it for truthiness.",
    "related": [
      "fluent_community/autg/password_confirmation",
      "fluent_community/auth/signup_fields"
    ]
  },
  "fluent_community/auth/pre_content": {
    "summary": "Filters whether your own output replaces the body of the auth page.",
    "details": "Core never prints the return value. The callback that renders the auth forms applies this filter first. If the result is not empty, the callback returns without drawing anything. So a truthy return works as a veto, and you must echo your markup inside your filter callback. If you return an empty string, the built-in login, signup, reset password and accept invitation screens stay.",
    "params": [
      {
        "name": "preContent",
        "type": "string",
        "desc": "An empty string on entry."
      },
      {
        "name": "context",
        "type": "string",
        "desc": "The headless page `scope`. It is `user_registration` on the auth page."
      },
      {
        "name": "targetForm",
        "type": "string",
        "desc": "The form about to render: `login`, `register`, `reset_password` or `accept_invitation`."
      },
      {
        "name": "frameData",
        "type": "array",
        "desc": "Frame data: `logo`, `title`, `description`, `button_label`."
      }
    ],
    "returns": "`string`. Any non-empty value stops the default auth markup. Core discards the string itself, so echo your own output.",
    "related": [
      "fluent_community/headless/content"
    ]
  },
  "fluent_community/auth/registration_enabled": {
    "summary": "Filters whether members can register themselves.",
    "details": "The base value is the WordPress `users_can_register` option. When that option is off, the plugin's `explicit_registration` setting can still turn registration on. The value controls the signup form, the \"Login / Signup\" button label, the signup links and the check in the registration endpoint. A valid invitation skips this check on each of those paths. So if you return `false`, you close public registration without breaking invitations.",
    "params": [
      {
        "name": "enabled",
        "type": "bool",
        "desc": "Whether self-registration is open."
      }
    ],
    "returns": "`bool`. Callers treat it as a boolean.",
    "related": [
      "fluent_community/auth/signup_fields"
    ]
  },
  "fluent_community/auth/settings": {
    "summary": "Filters the stored configuration of the login and signup screens.",
    "details": "Core applies it in `AuthenticationService::getAuthSettings()`, which every consumer uses. This is the place to change the auth screens. The array has a `login` branch and a `signup` branch. Each has a `banner` block (logo, title, description, colours, background) and a `form` block (title, description, button label and colours). Before the filter runs, core adds the terms field to `signup.form.fields.terms` if it is missing. `fluent_community/get_auth_settings` runs after this filter, but only for the admin settings screen.",
    "params": [
      {
        "name": "authSettings",
        "type": "array",
        "desc": "The full auth configuration, merged over the shipped defaults."
      }
    ],
    "returns": "`array`. The configuration. Consumers read nested keys directly, so keep the `login` and `signup` shape.",
    "related": [
      "fluent_community/get_auth_settings",
      "fluent_community/auth/signup_fields"
    ]
  },
  "fluent_community/auth/show_invitation_for_user": {
    "summary": "Fires to render the accept-invitation screen for a signed-in user who arrived with a valid invitation.",
    "details": "The plugin reaches it only when the visitor is logged in and the invitation is valid. The invitation must also have no email, or an email that matches the signed-in account. Core attaches `InvitationHandler::showCommunityOnBoard()`, so your callback adds to that screen and does not replace it. Echo your output. The plugin draws it inside the auth page body from `fluent_community/headless/content`.",
    "params": [
      {
        "name": "invitation",
        "type": "\\FluentCommunity\\Modules\\Auth\\Classes\\Invitation",
        "desc": "The invitation being accepted."
      },
      {
        "name": "frameData",
        "type": "array",
        "desc": "Auth page frame data: `logo`, `title`, `description`, `button_label`."
      }
    ],
    "related": [
      "fluent_community/auth/invitation",
      "fluent_community/headless/content"
    ]
  },
  "fluent_community/auth/signup_fields": {
    "summary": "Filters the field definitions that build and validate the registration form.",
    "details": "Both sides of registration read this filter. The form builder renders the fields. The AJAX handler takes from them the accepted request keys, the required field rules and each field's `sanitize_callback`. So the endpoint accepts a field you add here. It silently drops from the request a field you remove here. Core filters it in `app/Hooks/filters.php`: a terms field stored in the auth settings replaces the `terms` entry. Core removes `conf_password` after the filter when password confirmation is off. Do not rename `full_name`, `email`, `username` or `password`. The handler refers to them by name.",
    "params": [
      {
        "name": "fields",
        "type": "array",
        "desc": "Field definitions keyed by name. Each has `type`, `label` and `required`, and most have `placeholder` and `sanitize_callback`."
      },
      {
        "name": "invitation",
        "type": "\\FluentCommunity\\Modules\\Auth\\Classes\\Invitation",
        "desc": "The invitation being accepted when the form renders. It is `null` for an ordinary signup, during signup validation and on the admin settings screen."
      }
    ],
    "returns": "`array`. The field map, rendered in order.",
    "related": [
      "fluent_community/auth/login_fields",
      "fluent_community/auth/password_confirmation"
    ]
  },
  "fluent_community/auth/signup_verification_email_body": {
    "summary": "Filters the body of the registration verification code email.",
    "details": "If your callback changes the body, core places your HTML in the message section of the redesigned verification email, through `wp_kses_post()`. Return a fragment, not a whole document. If the body is unchanged, the email uses its own default content, not this HTML. Core sends the filtered HTML on its own only when an email render filter empties the email. The plain code is passed separately, so you can build your own message around it. Core keeps only a hash of the code in a transient, so this filter is the one place where the code can be read.",
    "params": [
      {
        "name": "message",
        "type": "string",
        "desc": "The default HTML body, which already contains the code."
      },
      {
        "name": "verificationCode",
        "type": "string",
        "desc": "The six-digit code, in clear text."
      },
      {
        "name": "formData",
        "type": "array",
        "desc": "The submitted registration data, including `email`, `first_name` and `last_name`."
      }
    ],
    "returns": "`string`. An HTML fragment.",
    "related": [
      "fluent_community/auth/signup_verification_mail_subject",
      "fluent_community/auth/two_factor_enabled"
    ]
  },
  "fluent_community/auth/signup_verification_mail_subject": {
    "summary": "Filters the subject line of the registration verification code email.",
    "details": "It fires only when signup email verification is on. It receives only the default subject, with no user or form data, so your callback must find any dynamic values itself. The matching body filter does receive the form data.",
    "params": [
      {
        "name": "subject",
        "type": "string",
        "desc": "The default subject, which names the community."
      }
    ],
    "returns": "`string`. The subject line, which core passes to the mailer without escaping.",
    "related": [
      "fluent_community/auth/signup_verification_email_body"
    ]
  },
  "fluent_community/auth/two_factor_enabled": {
    "summary": "Filters whether registration requires a verification code sent by email.",
    "details": "The value passed in is the result of `fluent_auth/verify_signup_email`, which core keeps for FluentAuth snippets. It is on by default. When it is on, the signup endpoint answers with a verification form instead of creating the account. The account is created only after the code is correct. Core turns it off for an invitation that carries a fixed email address, because the invitation already proves the address.",
    "params": [
      {
        "name": "enabled",
        "type": "bool",
        "desc": "Whether signup requires email verification. `true` by default."
      }
    ],
    "returns": "`bool`. Core checks it for truthiness.",
    "related": [
      "fluent_community/auth/signup_verification_mail_subject",
      "fluent_community/auth/signup_verification_email_body"
    ]
  },
  "fluent_community/base_url": {
    "summary": "Filters the absolute base URL that every portal link is built from.",
    "details": "The default is `home_url()` joined with the portal slug. Core runs the result through `rtrim()` before it appends the path, so a trailing slash does no harm. Core calls `Helper::baseUrl()` on nearly every request, so keep the callback cheap and free of side effects. When the routing type is `hash`, core appends the path after a `#`. Changing the host here does not change the rewrite rules. So an off-site value gives links that no longer resolve.",
    "params": [
      {
        "name": "baseUrl",
        "type": "string",
        "desc": "The portal base URL, `home_url()` plus the portal slug by default."
      }
    ],
    "returns": "`string`: an absolute URL. Core trims trailing slashes.",
    "related": [
      "fluent_community/portal_slug",
      "fluent_community/portal_route_type"
    ]
  },
  "fluent_community/before_auth_form_header": {
    "summary": "Prints above the heading of an auth form, with the form type as its argument.",
    "details": "It has three call sites, and the position differs. On the signup template and the native login template, it fires as the first child of `#fcom_user_onboard_wrap`, above the header block. On the FluentAuth login markup, it fires inside `.fcom_onboard_header`, directly above the title. Core uses it to print the \"X has invited you…\" banner. Core adds that callback inside the form render method, and only when an invitation is present.",
    "params": [
      {
        "name": "formType",
        "type": "string",
        "desc": "`login` or `signup`. The password-reset screen and the logged-in invitation-accept screen do not fire this hook."
      }
    ],
    "related": [
      "fluent_community/before_registration_form"
    ]
  },
  "fluent_community/before_comment_create": {
    "summary": "Fires with the prepared comment attributes just before the row is inserted.",
    "details": "It is read-only: the attributes are passed by value, so changing them does nothing. The filter on the next line, `fluent_community/comment/comment_data`, can change them. Everything is resolved at this point: rendered HTML, media, `parent_id` for replies, `is_admin` and `meta.mentioned_user_ids`. So it is a good place to log for validation, or to throw to stop the request.",
    "params": [
      {
        "name": "commentData",
        "type": "array",
        "desc": "The attributes the comment will be created with."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post being commented on."
      }
    ],
    "related": [
      "fluent_community/comment/comment_data",
      "fluent_community/comment_added"
    ]
  },
  "fluent_community/before_comment_delete": {
    "summary": "Fires just before a comment row is deleted, while the comment and its related rows can still be read.",
    "details": "It is the only place to capture a comment before it is gone, because `fluent_community/comment_deleted` gets only the ID. Attached media is reported separately through `fluent_community/comment/media_deleted`, right after this hook. The post's comment count is counted again after the delete. So the count on `$comment->post` is still the old value here. The delete endpoint fires it, and so does the member content purge (`MemberContentPurgeService`).",
    "params": [
      {
        "name": "comment",
        "type": "\\FluentCommunity\\App\\Models\\Comment",
        "desc": "The comment about to be deleted."
      }
    ],
    "related": [
      "fluent_community/comment_deleted",
      "fluent_community/comment/media_deleted"
    ]
  },
  "fluent_community/before_header_logo": {
    "summary": "Prints inside the header's left group, between the mobile menu button and the logo.",
    "details": "It fires from `app/Views/portal/header.php`. So it runs on every surface that renders the standard header: the standalone portal, the two theme frame templates and the Gutenberg block. An empty `#fcom_before_logo` div sits just before it as a client-side mount point. Your output goes into the markup as is, so escape it yourself.",
    "params": [
      {
        "name": "auth",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The current member's profile, or `null` for a guest."
      }
    ],
    "related": [
      "fluent_community/after_header_logo"
    ]
  },
  "fluent_community/before_header_menu_items": {
    "summary": "Prints in the header's right-hand menu list, between the notification bell and the account menu.",
    "details": "The name suggests the main navigation, but the hook fires inside `ul.fcom_user_context_menu_items` on the right of the header. For the main menu, use `fluent_community/after_header_menu`. It is the only header hook that receives the render context as a second argument. Core adds the admin settings cog here on pages where the sidebar footer is not drawn.",
    "params": [
      {
        "name": "auth",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The current member's profile, or `null` for a guest."
      },
      {
        "name": "context",
        "type": "string",
        "desc": "Render context: `headless`, `wp`, or `block_editor`."
      }
    ],
    "related": [
      "fluent_community/before_header_right_menu_items",
      "fluent_community/after_header_menu"
    ]
  },
  "fluent_community/before_header_right_menu_items": {
    "summary": "Prints as the first item of the header's right-hand `ul.fcom_user_context_menu_items`.",
    "details": "You are inside a `<ul>`, so print complete `<li>` elements. It runs before the search placeholder, the dark-mode toggle and the notification bell. On admin routes, core uses it to show the \"Customize Colors\" entry to site administrators.",
    "params": [
      {
        "name": "auth",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The current member's profile, or `null` for a guest."
      }
    ],
    "related": [
      "fluent_community/after_header_right_menu_items",
      "fluent_community/before_header_menu_items"
    ]
  },
  "fluent_community/before_js_loaded": {
    "summary": "Prints after the portal app markup and before the scripts, at the end of `<body>` on the standalone portal page.",
    "details": "It is the last hook before the SPA bundle is printed. Use it for JavaScript that the app expects to be defined already. In headless mode, core prints every `js_vars` entry here as a global variable, such as `fluentComAdmin` and `fcom_portal_general`. Pro's emoji module prints the CSS for its emoji sprite here. The hook fires right before `fluent_community/portal_footer`. Use that hook for anything that must run after the bundle. Pro's `ShortCodeHandler::renderApp()` also fires it, but nothing calls that method, so that call site is dead code.",
    "related": [
      "fluent_community/portal_footer",
      "fluent_community/headless/before_js_loaded"
    ]
  },
  "fluent_community/before_portal_dom": {
    "summary": "Prints inside the portal wrapper, right before the app markup.",
    "details": "The standalone portal page, both WordPress frame templates and the Gutenberg community block all fire it. It runs before the layout paints, so it suits scripts that must run before paint. Core uses it for the sidebar-collapse anti-flicker snippet.",
    "related": [
      "fluent_community/portal_header"
    ]
  },
  "fluent_community/before_portal_rendered": {
    "summary": "Fires in `PortalHandler::renderFullApp()` right before the portal page template renders.",
    "details": "It is the last point before any markup is printed. At this point the assets are enqueued, the dynamic meta data is resolved and the collapsed-sidebar `html_class` is set. PHP passes `$data` by value, so changing it has no effect. To change the payload, filter `fluent_community/portal_data_vars`. Use this hook to register late output callbacks, as the colour customiser does.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The full render payload, including `title`, `css_files`, `js_files`, `js_vars`, `isHeadless`, `route_group` and `landing_route`."
      }
    ],
    "related": [
      "fluent_community/portal_data_vars",
      "fluent_community/rendering_headless_portal"
    ]
  },
  "fluent_community/before_registration_form": {
    "summary": "Prints inside the signup card, above the registration form.",
    "details": "When FluentAuth is active, core prints the FluentAuth social login buttons here. The call site and the core callback do not match. The core callback declares a `$frameData` parameter, but `do_action()` passes no arguments. WordPress then passes an empty string, so that parameter never holds frame data. Declare your callback with no parameters.",
    "related": [
      "fluent_community/after_registration_form",
      "fluent_community/before_auth_form_header"
    ]
  },
  "fluent_community/before_sidebar_wrap": {
    "summary": "Prints right before the `#fcom_sidebar_wrap` element in the portal sidebar.",
    "details": "It does not fire when the sidebar renders for the AJAX refresh endpoint (`$context` of `ajax`). So anything printed here is missing after a client-side sidebar reload. Pro's PWA module uses it as the `top` slot for install prompts. Echo your output directly.",
    "params": [
      {
        "name": "context",
        "type": "string",
        "desc": "Render context: `headless`, `wp`, or `block_editor`. It is never `ajax`, because that context skips the hook."
      }
    ],
    "related": [
      "fluent_community/after_sidebar_wrap",
      "fluent_community/portal_sidebar"
    ]
  },
  "fluent_community/before_unblocking_user": {
    "summary": "Fires just before a member lifts a block.",
    "details": "The row still exists when callbacks run; the handler deletes it on the next line. Unblocking deletes the row. It does not restore it to level 1, so the old follow relationship is lost and no follow action fires afterwards.",
    "params": [
      {
        "name": "follow",
        "type": "\\FluentCommunityPro\\App\\Models\\Follow",
        "desc": "The level-0 follow row about to be deleted."
      },
      {
        "name": "xProfile",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "Profile of the user being unblocked."
      }
    ],
    "page": "members",
    "related": [
      "fluent_community/blocked_user"
    ]
  },
  "fluent_community/before_unfollowing_user": {
    "summary": "Fires just before a follow relationship is deleted.",
    "details": "Two endpoints fire it: `POST /profile/{username}/unfollow`, and `POST /profile/{userId}/toggle-follow` when the toggle means \"unfollow\". The row still exists when callbacks run. This is the last chance to read it, because the handler calls `$follow->delete()` on the next line. There is no matching \"after\" action.",
    "params": [
      {
        "name": "follow",
        "type": "\\FluentCommunityPro\\App\\Models\\Follow",
        "desc": "The follow row about to be deleted."
      },
      {
        "name": "xProfile",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "Profile of the user being unfollowed."
      }
    ],
    "related": [
      "fluent_community/followed_user"
    ]
  },
  "fluent_community/block_editor_footer": {
    "summary": "Prints after the editor mount point and before `</body>` in the lesson block editor document.",
    "details": "This document never calls `wp_footer()`. So core attaches the whole WordPress footer sequence here: footer scripts, script modules, media templates and global styles. If your output depends on those, register at a later priority.",
    "related": [
      "fluent_community/block_editor_head"
    ]
  },
  "fluent_community/block_editor_head": {
    "summary": "Prints as the last thing inside `<head>` of the standalone lesson block editor document.",
    "details": "The lesson editor renders its own complete HTML document in an iframe, without a theme. So `wp_head()` never runs on it. Instead, a private `fluent_block_editor/head` action runs the WordPress head routines just before this hook. Core uses this hook to link the editor stylesheets and inline the colour-scheme variables. The page exists only when the request carries `fluent_community_block_editor`.",
    "related": [
      "fluent_community/block_editor_footer",
      "fluent_community/block_editor_settings"
    ]
  },
  "fluent_community/block_editor_settings": {
    "summary": "Filters the complete settings object passed to the isolated block editor.",
    "details": "Core applies it last, after it merges in the editor styles, resolved assets, default styles and image sizes. So a callback sees the final object. The second argument is the editor context, such as `course_lesson`, `space_page` or one an add-on registered. Pro's email customizer uses it for its own context. The keys match the ones core Gutenberg expects: colour and font-size palettes, `allowedBlockTypes`, the placeholder strings and the `disableCustom*` switches. `@wordpress/block-editor` reads them in an iframe, not the WordPress editor. So standard `block_editor_settings_all` callbacks do not apply here.",
    "params": [
      {
        "name": "editorSettings",
        "type": "array",
        "desc": "The editor settings object, including `styles`, `imageSizes`, `allowedBlockTypes` and the palettes."
      }
    ],
    "returns": "`array`: the settings object, JSON-encoded into the editor page.",
    "related": [
      "fluent_community/allowed_block_types",
      "fluent_community/editor_i18n_strings"
    ]
  },
  "fluent_community/blocked_user": {
    "summary": "Fires after one member blocks another.",
    "details": "The plugin stores a block as a Follow row with level 0. The action fires when the handler creates a new row, and when it demotes an existing follow to a block. It also fires again when the row is already a block. This is a block between members, not a moderation action. The endpoint refuses when the target has community moderator access. It also refuses when the caller is a moderator.",
    "params": [
      {
        "name": "follow",
        "type": "\\FluentCommunityPro\\App\\Models\\Follow",
        "desc": "The follow row now at level 0."
      },
      {
        "name": "xProfile",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "Profile of the blocked user."
      }
    ],
    "page": "members",
    "related": [
      "fluent_community/before_unblocking_user"
    ]
  },
  "fluent_community/bookmarks_api_response": {
    "summary": "Filters the response of the bookmarked-posts listing.",
    "details": "The payload holds a `feeds` block with the usual paging keys. On page one it also holds `last_id`. The listing returns only `published` posts, so it never holds scheduled, pending or unlisted posts, even for moderators.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload with a `feeds` block and, on page one, `last_id`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/feeds_api_response"
    ]
  },
  "fluent_community/bulk_members/add_members_response": {
    "summary": "Filters the response of the endpoint that adds members to a space in bulk.",
    "details": "The endpoint applies this filter on both of its branches. One branch adds an explicit `user_ids` batch (at most 500 IDs per request). The other copies members from another course or space, and its payload also has `next_offset`. A callback sees the same counters on either branch.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "Counters: `added`, `skipped`, `failed`, `processed`, `total`, `has_more` and `message`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "All request parameters."
      },
      {
        "name": "spaceSlug",
        "type": "string",
        "desc": "The slug of the target space."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/bulk_members/import_members_response"
    ]
  },
  "fluent_community/bulk_members/add_students_response": {
    "summary": "Filters the response of the endpoint that enrolls students in a course in bulk.",
    "details": "The endpoint applies this filter on both of its branches. One branch enrolls an explicit `user_ids` batch (at most 500 IDs per request). The other copies members from another course or space, and its payload also has `next_offset`.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "Counters: `added`, `skipped`, `failed`, `processed`, `total`, `has_more` and `message`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "All request parameters."
      },
      {
        "name": "courseId",
        "type": "int",
        "desc": "The target course ID."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/bulk_members/import_students_response"
    ]
  },
  "fluent_community/bulk_members/crm_tag_members_resolve_response": {
    "summary": "Filters the response of resolving a FluentCRM tag into space members.",
    "details": "The code builds this hook name at runtime from a prefix and a suffix. A search for the literal string does not find it; the call site is the shared `runCrmTagResolve()` helper. FluentCRM must be active. The payload is one page of resolved user IDs plus counters. The caller pages through the tag with `offset` and `per_page` (50 to 500, 200 by default). With `create_missing`, the helper creates a WordPress user for each contact that has none. It does this only when the caller can create users; otherwise `creation_denied` is `true`.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "The resolved `user_ids`, the `failed`, `processed` and `total` counters, `next_offset`, `has_more` and `creation_denied`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "All request parameters."
      },
      {
        "name": "spaceSlug",
        "type": "string",
        "desc": "The slug of the space the tag is resolved for."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/bulk_members/crm_tag_students_resolve_response"
    ]
  },
  "fluent_community/bulk_members/crm_tag_students_resolve_response": {
    "summary": "Filters the response of resolving a FluentCRM tag into course students.",
    "details": "This is the course version of the member filter. It comes from the same runtime hook name in `runCrmTagResolve()`. FluentCRM must be active.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "The resolved `user_ids`, the `failed`, `processed` and `total` counters, `next_offset`, `has_more` and `creation_denied`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "All request parameters."
      },
      {
        "name": "courseId",
        "type": "int",
        "desc": "The course the tag is resolved for."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/bulk_members/crm_tag_members_resolve_response"
    ]
  },
  "fluent_community/bulk_members/import_members_response": {
    "summary": "Filters the response of the endpoint that imports a CSV or list of members into a space.",
    "details": "This is the import path. It can create WordPress users that do not exist yet; the add path never does. The importer creates users only when the request sends `create_missing` and the caller can create users. Each request handles at most 500 rows and stops early when it reaches the time limit. The counters cover the rows of this request. `has_more` is `true` when the importer stopped before the last row.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "Counters: `added`, `skipped`, `failed`, `processed`, `total`, `has_more` and `message`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "All request parameters."
      },
      {
        "name": "spaceSlug",
        "type": "string",
        "desc": "The slug of the target space."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/bulk_members/add_members_response"
    ]
  },
  "fluent_community/bulk_members/import_students_response": {
    "summary": "Filters the response of the endpoint that imports a CSV or list of students into a course.",
    "details": "This is the course version of the member import. It can create WordPress users that do not exist yet, under the same rules. It splits the work in the same way: at most 500 rows per request, with a time limit.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "Counters: `added`, `skipped`, `failed`, `processed`, `total`, `has_more` and `message`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "All request parameters."
      },
      {
        "name": "courseId",
        "type": "int",
        "desc": "The target course ID."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/bulk_members/add_students_response"
    ]
  },
  "fluent_community/bulk_members/{filterTag}": {
    "summary": "The runtime name behind the two FluentCRM tag-resolution response filters.",
    "details": "The caller passes in the suffix, so a search for a literal hook name finds nothing here. The suffix has exactly two live values, both from `BulkMembersController::runCrmTagResolve()`. Spaces use `fluent_community/bulk_members/crm_tag_members_resolve_response`. Courses use `fluent_community/bulk_members/crm_tag_students_resolve_response`. Hook those names, not this one. The hook is in Pro only, and FluentCRM must be active.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "The resolved `user_ids`, the `failed`, `processed` and `total` counters, `next_offset`, `has_more` and `creation_denied`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "All request parameters."
      },
      {
        "name": "contextId",
        "type": "mixed",
        "desc": "The space slug or the course ID, depending on which endpoint ran."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/bulk_members/crm_tag_members_resolve_response",
      "fluent_community/bulk_members/crm_tag_students_resolve_response"
    ]
  },
  "fluent_community/can_access_portal": {
    "summary": "Filters whether a user may access the community portal at all.",
    "details": "`Helper::canAccessPortal()` applies it at every return point. A callback sees the decision but not the reason. The access level, the role check and the active-profile check are all reduced to one boolean before the filter runs. No user ID is passed, so find the user yourself if you need it. A callback that always returns `true` also opens the portal to logged-out visitors.",
    "params": [
      {
        "name": "canAccess",
        "type": "bool",
        "desc": "The decision from the access level, the role list and the profile status."
      }
    ],
    "returns": "`bool`. Return `true` to allow portal access, `false` to deny it. The value is used as it is, so return a real boolean.",
    "related": [
      "fluent_community/super_admin_capability"
    ]
  },
  "fluent_community/can_view_comments_{feed}": {
    "summary": "Filters whether a post, lesson or space page shows its comments.",
    "details": "The placeholder is `$feed->type`. For example, it is `fluent_community/can_view_comments_text` for ordinary posts and `fluent_community/can_view_comments_course_lesson` for lessons. Pro uses `fluent_community/can_view_comments_space_page`. There is no unsuffixed variant. `FeedsHelper::commentsVisible()` applies it. The default is `true` for a normal post. For an opt-in type (a lesson or a space page) the default is that row's comments setting. A third argument, `$user`, is the reader when it is not the current user, for example a notification recipient, and `null` otherwise. If you return `false`, the comment list and the comment reactions list come back empty, not as an error. Editing a comment or reacting to it returns a 403, and the single-comment view returns a 404. Search results drop the post's comments, and notifications about its comments are not sent. On the comment list endpoint, the post has already passed its own visibility check.",
    "params": [
      {
        "name": "canViewComments",
        "type": "bool",
        "desc": "Whether to show the comments. `true` for a normal post; the comments setting for a lesson or space page."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post, lesson or space page that the comments belong to."
      }
    ],
    "returns": "`bool`. A falsy value hides the comments.",
    "related": [
      "fluent_community/user/space/permissions"
    ]
  },
  "fluent_community/can_view_leaderboard_members": {
    "summary": "Filters whether the current user may see the member list on the leaderboard.",
    "details": "The default comes from the `leaderboard_members_visibility` privacy setting, with the same logic as the members-page check. The filter controls who sees the ranked members. It does not turn the leaderboard feature on or off.",
    "params": [
      {
        "name": "canView",
        "type": "bool",
        "desc": "The decision from the privacy setting."
      },
      {
        "name": "pageStatus",
        "type": "string",
        "desc": "The `leaderboard_members_visibility` setting: `everybody`, `logged_in`, or a moderator-only value."
      }
    ],
    "returns": "`bool`. Return `true` to allow viewing.",
    "related": [
      "fluent_community/can_view_members_page"
    ]
  },
  "fluent_community/can_view_members_page": {
    "summary": "Filters whether the current user may view the members directory.",
    "details": "The default comes from the `members_page_status` privacy setting. It has the same three cases as the profile and leaderboard checks. The filter controls the directory page only. `fluent_community/can_view_user_profile` controls single profiles.",
    "params": [
      {
        "name": "canView",
        "type": "bool",
        "desc": "The decision from the privacy setting."
      },
      {
        "name": "pageStatus",
        "type": "string",
        "desc": "The `members_page_status` setting: `everybody`, `logged_in`, or a moderator-only value."
      }
    ],
    "returns": "`bool`. Return `true` to allow viewing.",
    "related": [
      "fluent_community/can_view_user_profile",
      "fluent_community/can_view_leaderboard_members"
    ]
  },
  "fluent_community/can_view_user_profile": {
    "summary": "Filters whether the current user may view a member profile page.",
    "details": "The default comes from the `profile_page_visibility` privacy setting. `everybody` gives `true` and `logged_in` gives the login state. Any other value means \"own profile or moderator\". The plugin passes `$pageStatus` so you can relax one mode without hard-coding the others. `$targetUserId` is often `null`. The own-profile check compares it with a strict `===`, so a string ID does not match.",
    "params": [
      {
        "name": "canView",
        "type": "bool",
        "desc": "The decision from the privacy setting."
      },
      {
        "name": "pageStatus",
        "type": "string",
        "desc": "The `profile_page_visibility` setting: `everybody`, `logged_in`, or a moderator-only value."
      },
      {
        "name": "targetUserId",
        "type": "int",
        "desc": "The profile owner's user ID. It can be `null` when the caller did not supply one."
      }
    ],
    "returns": "`bool`. Return `true` to allow viewing.",
    "related": [
      "fluent_community/can_view_members_page"
    ]
  },
  "fluent_community/check_rate_limit/create_comment": {
    "summary": "Fires while a comment is created, so rate limiters can stop the request.",
    "details": "It fires inside the database transaction, after a lock on the user. At this point the comment text is validated and the target post is loaded, but only the user is passed. It runs just before the duplicate check and the insert. Core attaches `RateLimitHandler::maybeLimitComment()`. It throws when the member has reached the `fluent_community/rate_limit/comments_per_minute` limit for the last 60 seconds. To refuse a comment, throw an exception; the controller returns its message with HTTP 429. There is no return value.",
    "params": [
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The logged-in commenter."
      }
    ],
    "related": [
      "fluent_community/rate_limit/comments_per_minute",
      "fluent_community/check_rate_limit/create_post"
    ]
  },
  "fluent_community/check_rate_limit/create_post": {
    "summary": "Fires twice while a post is created, so rate limiters can stop the request.",
    "details": "The first call is at the top of `FeedsController::store()`, before any validation or sanitizing. The second call is inside the database transaction, after a lock on the user and just before the duplicate check and the insert. So callbacks must give the same answer when they run twice. Core attaches `RateLimitHandler::maybeLimitPost()`. It throws when the author has reached the `fluent_community/rate_limit/posts_per_5_minutes` limit for the last five minutes. To refuse a post from here, throw an exception; the controller returns its message with HTTP 429. There is no return value. Site admins are exempt inside core's callback, not before the hook.",
    "params": [
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The logged-in author."
      }
    ],
    "related": [
      "fluent_community/rate_limit/posts_per_5_minutes",
      "fluent_community/check_rate_limit/create_comment"
    ]
  },
  "fluent_community/check_rate_limit/media_upload": {
    "summary": "Runs before an upload is processed, so a rate limiter can stop it.",
    "details": "Core attaches `RateLimitHandler::maybeLimitMediaUpload()`. It counts the member's uploads in a locked per-minute counter and throws an exception once the member passes `fluent_community/rate_limit/media_upload_per_minute`. Site administrators are exempt inside that callback. At the upload endpoint it runs after the PHP upload size check and before MIME validation, so no file data is available yet. The endpoint answers 429 with the exception message. The MCP image upload fires it too, before it fetches the image, and returns the message as a `WP_Error`.",
    "params": [
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The uploading member."
      }
    ],
    "related": [
      "fluent_community/rate_limit/media_upload_per_minute"
    ]
  },
  "fluent_community/color_config_api_response": {
    "summary": "Filters the payload that the colour customiser loads its state from.",
    "details": "`config` is `fluent_community/color_schmea_config` resolved with the `edit` context. `schemas` is the full set of built-in light and dark skins, with every selector and property, plus the custom skin. The customiser renders its controls from it. Adding a skin here makes it selectable, but it does not make it generate CSS. The CSS comes from `Utility::getColorSchemas()`; this payload only exposes it.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "`config` and `schemas`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/color_schmea_config",
      "fluent_community/suggested_colors"
    ]
  },
  "fluent_community/color_schmea_config": {
    "summary": "Filters the stored colour scheme selection and per-selector overrides.",
    "details": "The hook name has a typo, \"schmea\", and you must use it exactly. Core supplies only the empty default. Pro merges the saved `portal_color_config` option over it. So on a free install the portal always renders the default light and dark skins. If a `cached_css` key is present, core uses it and skips CSS generation. If `cached_css` is present and `version` does not match the plugin version, core fires `fluent_community/recache_color_schema` and still returns the old CSS for this request. `$context` is `view` on the main render paths. `Utility::getColorSchemas()` passes `edit` to build the custom skin, and the customiser endpoint passes `edit` too. CSS generation calls `getColorSchemas()`, so a render without `cached_css` also runs the filter with `edit`.",
    "params": [
      {
        "name": "config",
        "type": "array",
        "desc": "`light_schema`, `dark_schema`, `light_config`, `dark_config`, `version`, and optionally `cached_css`."
      },
      {
        "name": "context",
        "type": "string",
        "desc": "`view` or `edit`. See the note above for which path passes which."
      }
    ],
    "returns": "`array`: the colour configuration. A returned `cached_css` string skips generation.",
    "related": [
      "fluent_community/recache_color_schema",
      "fluent_community/color_config_api_response"
    ]
  },
  "fluent_community/comment/comment_data": {
    "summary": "Filters the attributes that a new comment is created from.",
    "details": "It is the filter that runs before a comment is saved. It runs right after the read-only `fluent_community/before_comment_create` action. Set `status` to a value other than `published` to send the comment to the held-comment branch. Pro's moderation holds comments this way. There is no `WP_Error` rule, unlike the post filters. The controller passes what you return straight to `Comment::create()`, so throw if you need to stop.",
    "params": [
      {
        "name": "commentData",
        "type": "array",
        "desc": "The attributes to create the comment with: `post_id`, `message`, `message_rendered`, `parent_id`, `is_admin`, `meta`, `status`."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post being commented on."
      }
    ],
    "returns": "`array`: the attribute map. Core does not validate it, so unknown keys reach the model.",
    "related": [
      "fluent_community/comment/update_comment_data",
      "fluent_community/before_comment_create"
    ]
  },
  "fluent_community/comment/media_deleted": {
    "summary": "Asks for media attached to a comment to be detached and cleaned up.",
    "details": "It is a request to clean up, not a report that a delete happened. Core's `CleanupHandler::queueMediaDelete()` deletes local media and deactivates remote media. The call sites pass different things. Editing a comment passes only the media rows that the edit dropped. Deleting a comment, by the endpoint or the member content purge, passes the whole `media` relation. It does not fire when an edit drops no media.",
    "params": [
      {
        "name": "media",
        "type": "\\FluentCommunity\\Framework\\Database\\Orm\\Collection",
        "desc": "The `Media` rows to clean up."
      }
    ],
    "related": [
      "fluent_community/feed/media_deleted",
      "fluent_community/handle_remove_bulk_media"
    ]
  },
  "fluent_community/comment/new_comment_response": {
    "summary": "Filters the response returned when a new comment is not published.",
    "details": "The controller applies it only on the held-for-moderation branch. The success path returns its payload with no filter. So this is not a general response filter for new comments. It exists so Pro can tell the author why the comment is pending. The `comment` value is the raw model with its relations loaded.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "Response payload: `comment` and `message`."
      },
      {
        "name": "comment",
        "type": "\\FluentCommunity\\App\\Models\\Comment",
        "desc": "The stored comment, with its status that is not published."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/comment/new_comment_{comment}",
      "fluent_community/comment/patch_comment_response"
    ]
  },
  "fluent_community/comment/new_comment_{comment}": {
    "summary": "Fires for a new comment that was not published; the suffix is the comment status.",
    "details": "In practice the name in use is `fluent_community/comment/new_comment_pending`. It fires when moderation holds a comment back. Pro listens there to attach the flag record. A held comment fires neither `fluent_community/comment_added` nor its post-type version. So if you count comments, handle this case too.",
    "params": [
      {
        "name": "comment",
        "type": "\\FluentCommunity\\App\\Models\\Comment",
        "desc": "The stored comment, with its status that is not published."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post the comment belongs to."
      }
    ],
    "related": [
      "fluent_community/comment_added",
      "fluent_community/comment/new_comment_response"
    ]
  },
  "fluent_community/comment/patch_comment_response": {
    "summary": "Filters the response of the comment patch endpoint.",
    "details": "The patch endpoint handles only the pin toggle, and only moderators and admins may call it. The controller applies the filter whether or not anything changed. It passes four arguments. The request data is last, not second as in most response filters.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "Response payload: `comment` and `message`."
      },
      {
        "name": "comment",
        "type": "\\FluentCommunity\\App\\Models\\Comment",
        "desc": "The comment after the patch."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post the comment belongs to."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/comment/updated"
    ]
  },
  "fluent_community/comment/react_added": {
    "summary": "Fires when a member likes a comment.",
    "details": "It fires only when `wasRecentlyCreated` is true. So sending the same like again does nothing and does not fire it again. The comment's higher `reactions_count` is already saved. Comment reactions have no type: unlike post reactions, there is no bookmark version. Core uses it to create the reply-liked notification.",
    "params": [
      {
        "name": "reaction",
        "type": "\\FluentCommunity\\App\\Models\\Reaction",
        "desc": "The stored reaction row."
      },
      {
        "name": "comment",
        "type": "\\FluentCommunity\\App\\Models\\Comment",
        "desc": "The comment that was liked."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post the comment belongs to."
      }
    ],
    "related": [
      "fluent_community/comment/react_removed",
      "fluent_community/feed/react_added"
    ]
  },
  "fluent_community/comment/react_removed": {
    "summary": "Fires when a member removes a like from a comment.",
    "details": "It fires only when a row was actually deleted, so removing a like that does not exist is silent. The reaction is gone at this point. Unlike the add side, no reaction model is passed, so the arguments do not tell you which user acted.",
    "params": [
      {
        "name": "comment",
        "type": "\\FluentCommunity\\App\\Models\\Comment",
        "desc": "The comment, with the lower count already saved."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post the comment belongs to."
      }
    ],
    "related": [
      "fluent_community/comment/react_added"
    ]
  },
  "fluent_community/comment/update_comment_data": {
    "summary": "Filters the attributes that an edited comment is about to be saved with.",
    "details": "It is the update-side partner of `fluent_community/comment/comment_data`, with two more arguments. The controller fills what you return onto the model, and the changed-attributes check uses the result. If the returned attributes match the stored comment, nothing is saved. Then neither `fluent_community/comment_updated` nor its post-type version fires. Pro uses this filter to flag an edited comment again.",
    "params": [
      {
        "name": "commentData",
        "type": "array",
        "desc": "The attributes for the edit."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post the comment belongs to."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload. It holds `is_admin`."
      },
      {
        "name": "comment",
        "type": "\\FluentCommunity\\App\\Models\\Comment",
        "desc": "The comment as it is stored now."
      }
    ],
    "returns": "`array`: the attribute map.",
    "related": [
      "fluent_community/comment/comment_data"
    ]
  },
  "fluent_community/comment/updated": {
    "summary": "Fires after a comment is changed through the moderator patch endpoint.",
    "details": "It is a different event from `fluent_community/comment_updated`, which covers an author's edits to the body. This one runs only for the pin toggle. The patch endpoint accepts only `is_sticky`, needs moderator or admin rights, and refuses to pin a reply. Pinning a comment first unpins every other comment on the post. Those bulk unpins do not fire the hook.",
    "params": [
      {
        "name": "comment",
        "type": "\\FluentCommunity\\App\\Models\\Comment",
        "desc": "The comment after saving."
      },
      {
        "name": "dirty",
        "type": "array",
        "desc": "The changed attributes as `getDirty()` returned them; in practice only `is_sticky`."
      }
    ],
    "related": [
      "fluent_community/comment_updated",
      "fluent_community/comment/patch_comment_response"
    ]
  },
  "fluent_community/comment_added": {
    "summary": "Fires after a published comment or reply is stored and its media attached.",
    "details": "Comments held for moderation never reach it; they fire `fluent_community/comment/new_comment_{status}` instead. A post-type version, `fluent_community/comment_added_{feed->type}`, fires right before it. So if you listen to both, you handle the same comment twice. Only `CommentsController::store()` passes the third argument. The Pro moderation-approval path passes only two.",
    "params": [
      {
        "name": "comment",
        "type": "\\FluentCommunity\\App\\Models\\Comment",
        "desc": "The stored comment, with relations loaded."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post the comment belongs to."
      },
      {
        "name": "mentionedUsers",
        "type": "array",
        "desc": "Mentioned user models found in the comment body. Optional; missing on the moderation-approval path."
      }
    ],
    "related": [
      "fluent_community/comment_updated",
      "fluent_community/comment_deleted"
    ]
  },
  "fluent_community/comment_added_async": {
    "summary": "Action Scheduler job that sends the comment notification emails for one comment.",
    "details": "`EmailNotificationHandler::handleNewCommentEvent()` queues it to run at once in three cases: the comment mentions someone, the post author wants comment email, or a reply-thread participant wants reply email. When the handler nears its time limit, it queues the same action again. It passes the last notified user ID as the position. So it fires many times for a busy thread.",
    "params": [
      {
        "name": "commentId",
        "type": "int",
        "desc": "ID of the comment to send notifications for."
      },
      {
        "name": "lastUserId",
        "type": "int",
        "desc": "Highest recipient ID already emailed; 0 on the first batch."
      }
    ],
    "related": [
      "fluent_community/comment_added",
      "fluent_community/email_notify_new_posts"
    ]
  },
  "fluent_community/comment_added_{feed}": {
    "summary": "Fires for a new published comment, with the parent post's type as the suffix.",
    "details": "The suffix is `$feed->type`. So the names in use are `fluent_community/comment_added_text` for normal posts and `fluent_community/comment_added_course_lesson` for course lessons. It fires right before the generic `fluent_community/comment_added`, so if you listen to both, you handle the same comment twice. Pro fires it again from the moderation-approval path when a held comment is published.",
    "params": [
      {
        "name": "comment",
        "type": "\\FluentCommunity\\App\\Models\\Comment",
        "desc": "The stored comment, with relations loaded."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post or lesson the comment belongs to."
      }
    ],
    "related": [
      "fluent_community/comment_added"
    ]
  },
  "fluent_community/comment_api_response": {
    "summary": "Filters the single-comment response.",
    "details": "The portal calls this endpoint when it links straight to a comment and when it opens a comment for editing. With `context=edit`, the controller changes the payload first. It removes `meta` and moves any attached images to a `media_images` property. If the comment has a preview not from the uploader, the controller puts it back under `meta.media_preview`. The controller checks access against the parent post before the filter runs.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload with a `comment` key."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters, including `context`."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/comments_api_response"
    ]
  },
  "fluent_community/comment_deleted": {
    "summary": "Fires after a comment row is deleted and the post's comment count is counted again.",
    "details": "The first argument is the comment ID, not a model. The row is already gone when the hook runs. So capture what you need from the comment earlier, in `fluent_community/before_comment_delete`. Attached media is reported earlier through `fluent_community/comment/media_deleted`. The delete endpoint fires it, and so does the member content purge (`MemberContentPurgeService`).",
    "params": [
      {
        "name": "commentId",
        "type": "int",
        "desc": "ID of the deleted comment."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post the comment belonged to."
      }
    ],
    "related": [
      "fluent_community/comment_added"
    ]
  },
  "fluent_community/comment_deleted_{feed}": {
    "summary": "Fires after a comment is deleted, with the parent post's type as the suffix.",
    "details": "The suffix is `$feed->type`. It fires right before the generic hook, so both run for every delete. As with the generic hook, the first argument is an ID, not a model, because the row is already gone. The post's `comments_count` is already counted again and saved, and `updated_at` is unchanged.",
    "params": [
      {
        "name": "commentId",
        "type": "int",
        "desc": "ID of the deleted comment."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post the comment belonged to."
      }
    ],
    "related": [
      "fluent_community/comment_deleted",
      "fluent_community/before_comment_delete"
    ]
  },
  "fluent_community/comment_notification/email_sections": {
    "page": "emails",
    "summary": "Adds extra HTML to the new comment and reply notification email.",
    "details": "This filter works like the post notification filters. The difference is the third argument: it is the comment, not the post. Reach the post through `$comment->post` if you need it. Core applies the filter once per recipient in the send loop.",
    "params": [
      {
        "name": "sections",
        "type": "array",
        "desc": "`before_content` and `after_content`, both empty strings by default."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The recipient."
      },
      {
        "name": "comment",
        "type": "\\FluentCommunity\\App\\Models\\Comment",
        "desc": "The comment that the email is about."
      }
    ],
    "returns": "`array`. Core reads only `before_content` and `after_content`.",
    "related": [
      "fluent_community/new_feed_notification/email_sections"
    ]
  },
  "fluent_community/comment_order_options": {
    "summary": "Filters the comment sort options that a space admin can choose as the space default.",
    "details": "The defaults are `oldest` (labelled \"Earliest\"), `latest`, `popular` and `most_replied`. The list reaches the portal as `comment_order_by_options`, and only the space settings form uses it. The sort dropdown that readers see is fixed in the Vue components, and the client does the sorting. So a key you add here becomes a valid space default, but no code knows how to apply it. Removing keys is safe. `$context` is `comment` at the only current call site.",
    "params": [
      {
        "name": "options",
        "type": "array",
        "desc": "Sort keys mapped to translated labels."
      },
      {
        "name": "context",
        "type": "string",
        "desc": "The list being sorted; `comment` today."
      }
    ],
    "returns": "`array`: a map of sort key to label, in display order.",
    "related": [
      "fluent_community/portal_vars"
    ]
  },
  "fluent_community/comment_report_added_async": {
    "summary": "Runs as an Action Scheduler task that emails moderators about a reported or auto-flagged comment.",
    "details": "It is the comment version of `fluent_community/post_report_added_async`. It batches, resumes and picks recipients in the same way. The email has a \"Review the comment\" button. Its link carries a `comment_id` query parameter so the portal scrolls to the comment. The task returns without sending if the report, the comment or its post has been deleted. Pro only.",
    "params": [
      {
        "name": "reportId",
        "type": "int",
        "desc": "ID of the moderation record."
      },
      {
        "name": "lastUserId",
        "type": "int",
        "desc": "Resume point: this run mails only users with a higher ID. `0` the first time."
      }
    ],
    "related": [
      "fluent_community/post_report_added_async"
    ]
  },
  "fluent_community/comment_updated": {
    "summary": "Fires after an edited comment is saved, if the save changed something.",
    "details": "It fires only when the comment has changed attributes, so an edit that changes nothing is silent. Media attached to the comment is updated first. Media that the edit dropped is reported separately through `fluent_community/comment/media_deleted`. The post-type version, `fluent_community/comment_updated_{feed->type}`, fires right after this one.",
    "params": [
      {
        "name": "comment",
        "type": "\\FluentCommunity\\App\\Models\\Comment",
        "desc": "The comment after saving, with relations loaded."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post the comment belongs to."
      }
    ],
    "related": [
      "fluent_community/comment_added"
    ]
  },
  "fluent_community/comment_updated_{feed}": {
    "summary": "Fires after an edited comment is saved, with the parent post's type as the suffix.",
    "details": "The suffix is `$feed->type`. It fires right after the generic hook, under the same changed-attributes check. So an edit that changed nothing fires neither hook. Media that the edit dropped is already reported through `fluent_community/comment/media_deleted`.",
    "params": [
      {
        "name": "comment",
        "type": "\\FluentCommunity\\App\\Models\\Comment",
        "desc": "The comment after saving, with relations loaded."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post the comment belongs to."
      }
    ],
    "related": [
      "fluent_community/comment_updated"
    ]
  },
  "fluent_community/comments_api_response": {
    "summary": "Filters the comment listing response for one post.",
    "details": "The endpoint returns every comment on the post at once. There is no paging, and the client does the sorting, so the payload can be large on a busy thread. Replies sit in the same flat list and have a `parent_id`. The endpoint returns an empty list early, without this filter, in two cases. One is a locked course lesson. The other is when `fluent_community/can_view_comments_{type}` hides the comments.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload with a `comments` collection."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/comments_query_response",
      "fluent_community/can_view_comments_{feed}"
    ]
  },
  "fluent_community/comments_query_response": {
    "summary": "Filters a post's comment collection before the viewer's likes are marked on it.",
    "details": "It receives a collection of `Comment` models, not an array and not a response payload. Return a collection, or the `each()` call that follows fails. It runs after moderation-status scoping and after comments from inactive profiles are removed. So it is the right place to drop or reorder comments. Use `fluent_community/comments_api_response` to change the response shape.",
    "params": [
      {
        "name": "comments",
        "type": "\\FluentCommunity\\Framework\\Database\\Orm\\Collection",
        "desc": "The post's comments, with `xprofile` loaded."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The comment collection.",
    "related": [
      "fluent_community/comments_api_response"
    ]
  },
  "fluent_community/content_flagged": {
    "summary": "Fires when member reports push a post, comment or course review over the flag threshold and the plugin hides it.",
    "details": "The plugin reaches it only when content moderation is on and `flag_after_threshold` is above zero. The report must come from a member; auto-flag reports do not count. For a post or comment, the content must still be `published` and the report count must meet the threshold. When callbacks run, the content status is already `pending` and the report is marked `flagged`. For a flagged comment, the plugin has already lowered its post's comment count by one. For a course review, `CourseReviewService::holdOnReportThreshold()` hides an approved review and counts only open member reports. Pro only.",
    "params": [
      {
        "name": "report",
        "type": "\\FluentCommunityPro\\App\\Models\\Moderation",
        "desc": "The moderation record that crossed the threshold."
      },
      {
        "name": "content",
        "type": "mixed",
        "desc": "The flagged `Feed`, `Comment` or course review model, already saved as `pending`."
      }
    ],
    "related": [
      "fluent_community/content_moderation/created"
    ]
  },
  "fluent_community/content_moderation/created": {
    "summary": "Fires when a moderation report is created against a post, comment or course review.",
    "details": "It covers member reports and automatic flags, such as profanity or first-post approval. An automatic flag has `meta.flagged_by = auto` and no `user_id`, so check those before you treat a report as sent by a person. The automatic flag paths also fire it when an edited post or comment is flagged again; then the existing auto report is updated, not created. Member reports pass a third argument: `post` or `comment` from the report endpoint, or `course_review` from the course review report. The automatic flag paths pass only two arguments. Pro attaches several handlers here, among them the threshold check that can fire `fluent_community/content_flagged`.",
    "params": [
      {
        "name": "report",
        "type": "\\FluentCommunityPro\\App\\Models\\Moderation",
        "desc": "The stored moderation record."
      },
      {
        "name": "content",
        "type": "mixed",
        "desc": "The reported `Feed`, `Comment` or course review model."
      },
      {
        "name": "contentType",
        "type": "string",
        "desc": "`post`, `comment` or `course_review`. Optional: only member reports supply it."
      }
    ],
    "related": [
      "fluent_community/content_flagged",
      "fluent_community/report_reasons"
    ]
  },
  "fluent_community/convert_image_to_webp": {
    "summary": "Sets whether an uploaded image is converted to WebP.",
    "details": "The default is true unless the request sent `disable_convert=yes`. Conversion can happen in two places. During a resize, the resized image is saved as WebP. Without a resize, core converts the file afterwards, unless the request sent `skip_convert`. So returning `true` converts a small image too, when its extension can be converted. Two call sites carry this filter: the media upload endpoint and `UploadHelper::finishImageUpload()`, which the MCP image upload uses.",
    "params": [
      {
        "name": "willWebPConvert",
        "type": "bool",
        "desc": "Whether conversion is allowed. True unless the request turned it off."
      },
      {
        "name": "file",
        "type": "array",
        "desc": "The uploaded file data: `file`, `url`, `type`."
      }
    ],
    "returns": "`bool`. `false` keeps the original format.",
    "related": [
      "fluent_community/media_upload_resize",
      "fluent_community/media_upload_max_width_{context}"
    ]
  },
  "fluent_community/course": {
    "summary": "Passes each course by reference while a course list is prepared for the front end.",
    "details": "It fires through `do_action_ref_array()`, so a callback declared as `function (&$course)` can add or change properties in place. That is unusual for an action, and it is why this hook exists. It runs once per course in the course directory and in the profile Courses tab. By then the enrolment state, progress, cover photo fallback and section, lesson and student counts are set. Single-course responses take a different path and apply `fluent_community/course/processed` instead.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course, passed by reference."
      }
    ],
    "related": [
      "fluent_community/course/processed",
      "fluent_community/courses_api_response"
    ]
  },
  "fluent_community/course/access_message_html": {
    "summary": "Filters the HTML shown in place of a lesson the current user cannot view.",
    "details": "The default markup is an `fcom_locker` block. Its wording already depends on the lock reason: sequential progress, a future open date for the lesson or the course, or no enrolment. `$config` carries `is_locked`, `lock_type` and `unlock_date`. Once the string is built, these keys are the only way to tell the cases apart. The return value is rendered as HTML, so escape any user-supplied text yourself.",
    "params": [
      {
        "name": "accessMessage",
        "type": "string",
        "desc": "The default locked-lesson HTML."
      },
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course being viewed."
      },
      {
        "name": "lesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The locked lesson."
      },
      {
        "name": "config",
        "type": "array",
        "desc": "Lock context: `is_locked`, `lock_type` (for example `sequential` or `course_opens`) and `unlock_date`."
      }
    ],
    "returns": "`string`: the HTML to render in place of the lesson body.",
    "related": [
      "fluent_community/course/can_view_lesson"
    ]
  },
  "fluent_community/course/before_create": {
    "summary": "Fires with the assembled course attributes just before a course row is written.",
    "details": "The two call sites behave differently. On the create endpoint, the array is what `Course::create()` receives next. On the duplicate endpoint, the array holds the source course's attributes with a new title, slug, `draft` status and `created_by`. The copy is then made with `replicate()`, so that array is for reading only. This is an action, so a callback cannot change the attributes on either path.",
    "params": [
      {
        "name": "courseData",
        "type": "array",
        "desc": "Course attributes on the create path: `parent_id`, `title`, `privacy`, `description`, `status`, `settings`, `serial` and, when one was built, `slug`."
      }
    ],
    "related": [
      "fluent_community/course/created"
    ]
  },
  "fluent_community/course/before_delete": {
    "summary": "Fires before a course and everything attached to it are removed.",
    "details": "It is the last point at which the course's sections, lessons, comments, reactions and enrolments can all be read. The delete then runs in order. First, reactions and comments are deleted. Next, each section fires `fluent_community/section/before_deleted`, and each of its lessons fires `fluent_community/lesson/before_deleted`. Then the enrolments go, and last the course row.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course about to be deleted."
      }
    ],
    "related": [
      "fluent_community/course/deleted",
      "fluent_community/section/before_deleted"
    ]
  },
  "fluent_community/course/before_progress_reset": {
    "summary": "Fires before a student's progress in a course is wiped.",
    "details": "The completion rows and the course-completed record still exist here. Use this hook to record what the student had finished. It fires before the transaction opens, and it runs even if the reset then fails. In that case `fluent_community/course/progress_reset` does not follow.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course being reset."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the student."
      }
    ],
    "related": [
      "fluent_community/course/progress_reset"
    ]
  },
  "fluent_community/course/can_view_lesson": {
    "summary": "Filters whether a user may view a particular lesson.",
    "details": "`CourseHelper::resolveLessonAccess()` applies it just before the companion filter `fluent_community/course/lesson_access_info`. That filter can still override the decision and attach a lock reason, so returning `true` here is not the final word. This filter does not run when the course or the lesson is unpublished and the user is not a course admin. Pro attaches a callback that grants access to any lesson marked `is_free_preview`. That callback accepts only the first two arguments. Register yours with the `$accepted_args` count you need.",
    "params": [
      {
        "name": "canView",
        "type": "bool",
        "desc": "The starting decision: `true` when the user is enrolled and the section is open, is a course admin, or the course allows public lesson views. Sequential progress and lesson drip are applied later, in `fluent_community/course/lesson_access_info`."
      },
      {
        "name": "lesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The lesson being requested."
      },
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course the lesson belongs to."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The user requesting the lesson."
      }
    ],
    "returns": "`bool`: `true` to grant access.",
    "related": [
      "fluent_community/course/access_message_html"
    ]
  },
  "fluent_community/course/completed": {
    "summary": "Fires when a student's progress in a course reaches 100 per cent.",
    "details": "The lesson-completion endpoint checks progress after each completion. The first time a student reaches 100 per cent, core writes a `course_completed` activity row and fires this hook. A second call site fires it again for a student who already completed the course. That happens when the lesson just completed has a `scheduled_at` later than the activity row's last update. A lesson gets `scheduled_at` when it is first published, for example through the lesson PATCH endpoint. So finishing a lesson published after the student's earlier completion fires the hook again. It is registered as a FluentCRM automation trigger.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The completed course."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the student."
      }
    ],
    "related": [
      "fluent_community/course/lesson_completed",
      "fluent_community/course/progress_reset"
    ]
  },
  "fluent_community/course/created": {
    "summary": "Fires after a new course is created or duplicated.",
    "details": "On the create path, the course's cover photo and logo uploads are claimed and its categories synced before it fires. On the duplicate path, the categories, sections, lessons and attached documents are already copied. A course created with status `published` does not also fire `fluent_community/course/published`. That hook only sees status changes made through the update endpoint.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The new course."
      }
    ],
    "related": [
      "fluent_community/course/before_create",
      "fluent_community/course/published"
    ]
  },
  "fluent_community/course/deleted": {
    "summary": "Fires after a course row and its related records are deleted.",
    "details": "Only the integer ID remains, because the model is gone. Capture anything you need in `fluent_community/course/before_delete`. On this path a bulk delete removes the enrolment rows, so `fluent_community/course/student_left` does not fire for the students who lose access.",
    "params": [
      {
        "name": "courseId",
        "type": "int",
        "desc": "ID of the deleted course."
      }
    ],
    "related": [
      "fluent_community/course/before_delete"
    ]
  },
  "fluent_community/course/enrolled": {
    "summary": "Fires when a user gets an active enrolment in a course.",
    "details": "It is the course version of `fluent_community/space/joined`; courses never fire the space hook. It fires for a new enrolment, for a reactivated inactive or scheduled row, and when a scheduled enrolment opens on its date. The handler loads the course as a `Course` model first, so course relations are available. All three paths pass the enrolment row as the fourth argument.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course that was joined."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the student."
      },
      {
        "name": "by",
        "type": "string",
        "desc": "How the enrolment came about: `self`, `by_admin`, `automation`, `scheduled`, or an integration key. When a scheduled enrolment opens, this is the source stored when it was scheduled."
      },
      {
        "name": "created",
        "type": "\\FluentCommunity\\App\\Models\\SpaceUserPivot",
        "desc": "The enrolment row: newly created, reactivated, or opened from a schedule."
      }
    ],
    "related": [
      "fluent_community/space/joined",
      "fluent_community/course/topic_completed"
    ]
  },
  "fluent_community/course/exportable_student_row": {
    "summary": "Filters one row of the course student export.",
    "details": "It runs once per student. The keys are column headings: Name, Email, Username, Progress, Enrollment Date and Last Activity. Adding a key adds a column. Email is empty unless the current user has the `list_users` capability. Only students are exported, at most 5000 of them. Progress is computed in bulk beforehand, so a callback should not query it again per row.",
    "params": [
      {
        "name": "row",
        "type": "array",
        "desc": "Column heading => value map for one student."
      },
      {
        "name": "student",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The student profile, with `user` and `space_pivot` loaded."
      },
      {
        "name": "progress",
        "type": "int",
        "desc": "Completion percentage for this course."
      },
      {
        "name": "courseId",
        "type": "int",
        "desc": "The course the export was requested for."
      }
    ],
    "returns": "The row map to write to the export.",
    "related": [
      "fluent_community/admin_course_exportable_students_api_response"
    ]
  },
  "fluent_community/course/lesson_access_info": {
    "summary": "Filters the access decision for a lesson, together with the reason it is locked.",
    "details": "It runs right after `fluent_community/course/can_view_lesson`. That filter's result arrives here as `can_view`, and a callback may overturn it. Set `lock_type` to explain a lock: the value reaches the front end and picks the locked-lesson wording. A callback may also set `unlock_date`. When `can_view` ends up truthy, core clears `lock_type` and removes `unlock_date`. Core can still change the lock reason afterwards: for a member whose enrolment opens later, it sets `lock_type` to `course_opens`. Pro's lesson-drip lock (priority 9) and sequential-progress lock (priority 10) run here. `$ctx` tells you how the starting decision was reached, so you do not need to query again.",
    "params": [
      {
        "name": "access",
        "type": "array",
        "desc": "`can_view` (bool) and `lock_type` (string, empty by default)."
      },
      {
        "name": "lesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The lesson being resolved."
      },
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course it belongs to."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The viewer, or `null` for a guest."
      },
      {
        "name": "ctx",
        "type": "array",
        "desc": "How the starting decision was reached: `enrollment`, `section`, `is_admin`, `has_section_access` and `has_public_access`."
      }
    ],
    "returns": "`array`: keep the `can_view` and `lock_type` keys, because the caller reads both directly.",
    "related": [
      "fluent_community/course/can_view_lesson",
      "fluent_community/course/access_message_html"
    ]
  },
  "fluent_community/course/lesson_completed": {
    "summary": "Fires the first time a student completes a lesson.",
    "details": "It is tied to creating the completion row, not to the act of marking complete. A student may complete a lesson, mark it incomplete and complete it again. Core then reuses the existing row and returns early. So the hook fires once per student per lesson while that row exists. Only a progress reset, which deletes the rows, makes it fire again. It is registered as a FluentCRM automation trigger.",
    "params": [
      {
        "name": "lesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The completed lesson."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the student."
      }
    ],
    "related": [
      "fluent_community/course/topic_completed",
      "fluent_community/course/lesson_marked_incomplete"
    ]
  },
  "fluent_community/course/lesson_marked_incomplete": {
    "summary": "Fires when a student marks a lesson incomplete and a completion row exists for it.",
    "details": "Core keeps the completion row and sets its `type` to `incomplete`; it does not delete the row. That is why completing the lesson again does not fire `fluent_community/course/lesson_completed`. Core listens here to clear the video-watched record. On a gated lesson, the student must then watch the video again before completing it.",
    "params": [
      {
        "name": "lesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The lesson marked incomplete."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the student."
      }
    ],
    "related": [
      "fluent_community/course/lesson_completed",
      "fluent_community/is_allowed_to_complete_lesson"
    ]
  },
  "fluent_community/course/meta_fields": {
    "summary": "Collects extra settings sections to show on a course's settings screen.",
    "details": "It is the course version of `fluent_community/space/meta_fields`. It uses the same section shape and the same paired save action, `fluent_community/course/update_meta_settings_{provider}`. Unlike the space filter, it passes a third argument: the raw request payload. `FluentExtendApi::addMetaBox()` registers its callback with two arguments, so declare the count you need.",
    "params": [
      {
        "name": "metaFields",
        "type": "array",
        "desc": "Settings sections keyed by provider slug. Empty by default."
      },
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course whose settings are being shown."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload. Declare it only if you need it."
      }
    ],
    "returns": "`array`: the sections map. An empty array makes the endpoint return `null` for `meta_settings`.",
    "related": [
      "fluent_community/space/meta_fields"
    ]
  },
  "fluent_community/course/processed": {
    "summary": "Filters one course while it is prepared for a detail response.",
    "details": "`CourseController::processCourse()` applies it. That method serves the course-by-ID endpoint, the course-by-slug endpoint and each entry of the all-courses listing. The filter runs before the course details are rendered and before the section and lesson lists are built, so those are not on the model yet. It does not run for a secret course when the viewer is neither enrolled (or scheduled) nor a course admin. Pro uses it to add the welcome banner, and picks the enrolled or not-enrolled variant from the context array.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course, with `is_course_admin` and `can_self_enroll` set. A private course the viewer has not joined also has `lockscreen_config`."
      },
      {
        "name": "context",
        "type": "array",
        "desc": "`is_enrolled` (true for an active or a scheduled enrolment) and `is_scheduled` (true when the enrolment has not opened yet)."
      }
    ],
    "returns": "`\\FluentCommunity\\Modules\\Course\\Model\\Course`: the model. The caller keeps using it as an object, so do not return an array.",
    "related": [
      "fluent_community/course",
      "fluent_community/course_api_response"
    ]
  },
  "fluent_community/course/progress_reset": {
    "summary": "Fires after a student's lesson completions and course-completion record are deleted.",
    "details": "It fires only when the delete transaction succeeded. Both `completed` and `incomplete` completion rows are removed. The student starts from nothing, so `fluent_community/course/lesson_completed` fires again for lessons they had finished. Core listens here to clear the video-watched records for the whole course.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course that was reset."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the student."
      }
    ],
    "related": [
      "fluent_community/course/before_progress_reset",
      "fluent_community/course/lesson_completed"
    ]
  },
  "fluent_community/course/published": {
    "summary": "Fires when a course changes to published status through the admin editor.",
    "details": "It sits inside the dirty check and fires right after `fluent_community/course/updated` for the same save. It needs a change of status, so the previous status must be something other than `published`. Saving a course that is already published does not fire it. A course created with a published status never reaches it.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The newly published course."
      }
    ],
    "related": [
      "fluent_community/course/updated"
    ]
  },
  "fluent_community/course/scheduled/init_notification": {
    "summary": "Fires when Pro arms the section email for a section of a scheduled-drip course.",
    "details": "Pro fires it in two cases. The first is when a section's email is turned on in a course whose `course_type` is `scheduled`. The second is when the section's release date changes while its email is on. In the second case the unschedule action fires first, then this one, so callbacks must be safe to run more than once. Pro's listener queues nothing when the release date has already passed.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course."
      },
      {
        "name": "section",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseTopic",
        "desc": "The section whose email is being armed."
      }
    ],
    "related": [
      "fluent_community/course/scheduled/unschedule_notification"
    ]
  },
  "fluent_community/course/scheduled/send_notification_async": {
    "summary": "Action Scheduler task that emails the section-release notice for a scheduled course.",
    "details": "Pro queues it in the `fluent-community` group for the section's release time, converted to UTC. Its only argument is the section ID, so there is one task per section. The handler sends to active students with an active profile, in batches of 100, and skips undeliverable addresses. It does nothing when the course is unpublished or the section email is off. It stores its position in the section's `last_send_user_id` meta. When it nears its run-time limit, it queues this same action again, so one release can run many times. Pro only.",
    "params": [
      {
        "name": "sectionId",
        "type": "int",
        "desc": "ID of the section being released."
      }
    ],
    "related": [
      "fluent_community/course/structured/send_notification_async"
    ]
  },
  "fluent_community/course/scheduled/unschedule_notification": {
    "summary": "Fires when Pro cancels the section email for a section of a scheduled-drip course.",
    "details": "It fires when the section email is turned off, when the section is deleted, and when the release date changes (right before the matching init). It also fires once per section when the course switches away from the scheduled type. In that case the handler has already set each section's `email_enabled` to `no`.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course."
      },
      {
        "name": "section",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseTopic",
        "desc": "The section whose email is being cancelled."
      }
    ],
    "related": [
      "fluent_community/course/scheduled/init_notification"
    ]
  },
  "fluent_community/course/structured/init_notification": {
    "summary": "Fires when Pro arms the section email for a section of a structured course.",
    "details": "It is the structured version of the scheduled action. Structured courses release sections relative to each student's enrolment, so Pro queues one Action Scheduler job per enrolled student. Each job is keyed on the section ID and the user ID. Pro fires this action when the section email is turned on, and after the drip offset changes while the email is on. Release times that have already passed are skipped.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course."
      },
      {
        "name": "section",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseTopic",
        "desc": "The section whose email is being armed."
      }
    ],
    "related": [
      "fluent_community/course/structured/unschedule_notification"
    ]
  },
  "fluent_community/course/structured/send_notification_async": {
    "summary": "Action Scheduler task that emails one student the release notice for a structured section.",
    "details": "Structured courses release sections relative to each student's enrolment, so this task is queued per student. The arguments are the section ID and the user ID. `as_unschedule_all_actions()` matches on that pair when an enrolment ends or the email is turned off. Pro queues tasks when a student enrols, when a section email is turned on, and when a drip offset changes. Pro only.",
    "params": [
      {
        "name": "sectionId",
        "type": "int",
        "desc": "ID of the section being released."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the enrolled student."
      }
    ],
    "related": [
      "fluent_community/course/scheduled/send_notification_async",
      "fluent_community/course/enrolled"
    ]
  },
  "fluent_community/course/structured/unschedule_notification": {
    "summary": "Fires when Pro cancels the section email for a section of a structured course.",
    "details": "It fires when the section email is turned off, when the section is deleted, and when the drip offset changes (right before the matching init). It also fires once per section when the course switches away from the structured type.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course."
      },
      {
        "name": "section",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseTopic",
        "desc": "The section whose email is being cancelled."
      }
    ],
    "related": [
      "fluent_community/course/structured/init_notification"
    ]
  },
  "fluent_community/course/student_left": {
    "summary": "Fires after a student's enrolment row is removed from a course.",
    "details": "It is the course version of `fluent_community/space/user_left`; courses never fire the space hook. Deleting the course itself does not fire it, because a bulk query removes the enrolments. Cancelling an enrolment that has not opened yet fires `fluent_community/course/scheduled_enrollment_removed` instead. Pro listens to cancel drip emails and to sync the CRM. It is registered as a FluentCRM automation trigger.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course the student left."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the student who left."
      },
      {
        "name": "by",
        "type": "string",
        "desc": "What triggered the removal: `self`, `by_admin` or `automation`."
      }
    ],
    "related": [
      "fluent_community/course/enrolled",
      "fluent_community/space/user_left"
    ]
  },
  "fluent_community/course/topic_completed": {
    "summary": "Fires when completing a lesson makes every published lesson in its section complete for that student.",
    "details": "Core checks it inside the lesson-completion routine, right after `fluent_community/course/lesson_completed`. It counts only lessons with status `published`, so draft lessons do not hold completion back. It is checked only on the first completion of a lesson. Marking a lesson incomplete and completing it again does not fire it. It can fire again for the same section when the student completes a lesson added to that section later.",
    "params": [
      {
        "name": "topic",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseTopic",
        "desc": "The section (module) that is now fully complete."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the student."
      },
      {
        "name": "lesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The lesson whose completion finished the section."
      }
    ],
    "related": [
      "fluent_community/course/enrolled"
    ]
  },
  "fluent_community/course/update_meta_settings_{metaProvider}": {
    "summary": "Dynamic action that gives a provider its part of the course settings form to save.",
    "details": "The placeholder is the provider slug used when the section was added through `fluent_community/course/meta_fields`. Registration and saving must use the same key. It fires once per provider in the request's `meta_settings` map. It runs after the course fields are saved and the categories synced. The values arrive exactly as the form sent them, so sanitize them before you store them. `FluentExtendApi::addMetaBox()` wires up both halves for you.",
    "params": [
      {
        "name": "metaData",
        "type": "array",
        "desc": "The values sent for this provider, not sanitized."
      },
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course being saved."
      }
    ],
    "related": [
      "fluent_community/course/meta_fields",
      "fluent_community/space/update_meta_settings_{metaProvider}"
    ]
  },
  "fluent_community/course/updated": {
    "summary": "Fires after a course is saved from the admin editor with at least one changed column.",
    "details": "A dirty check guards it, so a save that changes nothing is silent. Settings-only changes count, because `settings` is one column. The third argument is a `clone` of the model taken before the new values were filled. It is the only way to see an old value. Pro compares `settings.course_type` across the two to cancel drip emails when the course type changes. Category sync and the meta-settings actions run after this hook.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course after saving."
      },
      {
        "name": "dirtyFields",
        "type": "array",
        "desc": "Changed attributes keyed by column, from `getDirty()`."
      },
      {
        "name": "prevCourse",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "A clone of the course as it was before the update."
      }
    ],
    "related": [
      "fluent_community/course/published",
      "fluent_community/course/created"
    ]
  },
  "fluent_community/course/welcome_banner_updated": {
    "summary": "Fires after course welcome banner settings are saved.",
    "details": "It runs after the settings are stored, so use it to clear a cache. The settings passed are the values after sanitizing and after the `fluent_community/update_course_welcome_banner_settings` filter.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course."
      },
      {
        "name": "settings",
        "type": "array",
        "desc": "The saved banner settings."
      }
    ],
    "related": [
      "fluent_community/update_course_welcome_banner_settings"
    ]
  },
  "fluent_community/course/{courseType}/unschedule_notification": {
    "summary": "Dynamic action that asks the drip-email scheduler to drop any pending email for a section.",
    "details": "The placeholder is the course type from `Course::getCourseType()`: `self_paced`, `scheduled` or `structured`. Only the `scheduled` and `structured` variants have listeners, so on a self-paced course nothing happens. Pro fires it when a section is about to be deleted and when a section email is turned off. A release-date or drip-offset change fires the concrete name as the first half of an unschedule-then-init pair. All of this is Pro only.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course the section belongs to."
      },
      {
        "name": "section",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseTopic",
        "desc": "The section whose email should be cancelled."
      }
    ],
    "related": [
      "fluent_community/course/{prevType}/unschedule_notification",
      "fluent_community/course/scheduled/send_notification_async"
    ]
  },
  "fluent_community/course/{prevType}/unschedule_notification": {
    "summary": "The same unschedule action, fired with a course's previous type after the type changes.",
    "details": "When a course switches between self-paced, scheduled and structured, the pending emails belong to the old scheme. Pro walks every section whose `email_enabled` is not `no`, sets it to `no`, and fires the unschedule action. The placeholder holds the previous type, not the current one. The signature and listeners are the same as `fluent_community/course/{courseType}/unschedule_notification`, so one callback should handle both. Pro only.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course whose type just changed."
      },
      {
        "name": "section",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseTopic",
        "desc": "A section whose email was not off. It is already saved with `email_enabled` set to `no`."
      }
    ],
    "related": [
      "fluent_community/course/{courseType}/unschedule_notification",
      "fluent_community/course/updated"
    ]
  },
  "fluent_community/course_api_response": {
    "summary": "Filters the response for a course fetched by slug, as on the course landing page.",
    "details": "The by-slug endpoint does more than the by-ID one. Unless the course hides the instructor view, it also loads the creator, the creator's total course count and the rendered bio. It adds the creator's total student count only when the course setting `show_instructor_students_count` is on. The rest is the shared `processCourse()` payload, so `fluent_community/course/processed` has already run.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The processed course payload: `course`, `sections` and the progress `track`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/get_course_api_response",
      "fluent_community/course/processed"
    ]
  },
  "fluent_community/course_info": {
    "summary": "Filters the course model returned to the admin course editor.",
    "details": "It serves only the admin single-course endpoint. By then the model has admin-only extras: its owner, `students_count`, `course_type` copied out of settings, the lockscreen and `category_ids`. When the course has students, it also has the completed count and the average progress. Pro's quiz module uses this filter to add the quiz route to the editor navigation.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course, with admin statistics attached."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`\\FluentCommunity\\Modules\\Course\\Model\\Course`: the model, returned to the client under a `course` key.",
    "related": [
      "fluent_community/admin_courses_api_response"
    ]
  },
  "fluent_community/course_lesson_api_response": {
    "summary": "Filters the response for a single lesson opened by slug.",
    "details": "The lesson has already been checked against the drip schedule, the enrolment and the access filters, and formatted to match. Its body is parsed only when the viewer may see it. `is_locked`, `lock_type` and `unlock_date` describe the result. To change access itself, use `fluent_community/course/lesson_access_info`. This filter runs too late for that.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "One key, `lesson`, which holds the formatted lesson."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/course/lesson_access_info",
      "fluent_community/lesson/get_public_meta"
    ]
  },
  "fluent_community/course_lesson_fullscreen_default": {
    "summary": "Filters whether the lesson view opens in fullscreen mode by default.",
    "details": "The value reaches the front end as `portal_vars.course_lesson_fullscreen`. The lesson view uses it only as the fallback for the viewer's stored `lesson_fs` preference. A viewer who has already toggled fullscreen keeps their own setting, so this affects first-time viewers. Return the string `'yes'`, because the check compares against that string.",
    "params": [
      {
        "name": "fullscreen",
        "type": "string",
        "desc": "`yes` to open in fullscreen, `no` otherwise. `no` by default."
      }
    ],
    "returns": "`string`: `'yes'` or `'no'`.",
    "related": [
      "fluent_community/course_section_collapse_default"
    ]
  },
  "fluent_community/course_section_collapse_default": {
    "summary": "Filters whether course sections start collapsed in the course view.",
    "details": "The value reaches the front end as `portal_vars.course_sections_collapsed`. The course view compares it loosely with `'yes'`, so return the string, not a boolean. It sets the starting state only. Once a viewer opens or closes a section, their choice wins for the rest of the visit.",
    "params": [
      {
        "name": "collapsed",
        "type": "string",
        "desc": "`yes` to start collapsed, `no` to start expanded. `no` by default."
      }
    ],
    "returns": "`string`: `'yes'` or `'no'`.",
    "related": [
      "fluent_community/course_lesson_fullscreen_default"
    ]
  },
  "fluent_community/course_smart_codes": {
    "summary": "Sets the smart codes offered in course section notification emails.",
    "details": "The value maps each placeholder token to a label. The editor uses it to fill its insert menu. A token you add here is only offered to the author. You must wire up its replacement yourself, or the token appears as literal text in the email.",
    "params": [
      {
        "name": "smartCodes",
        "type": "array",
        "desc": "Map of `{{token}}` => label."
      }
    ],
    "returns": "The smart code map.",
    "related": [
      "fluent_community/default_course_email_notification"
    ]
  },
  "fluent_community/course_view_json_ld": {
    "summary": "Filters the JSON-LD block printed on a course landing page.",
    "details": "It starts empty, so no structured data is printed unless a callback fills it. Pro's sitemap module supplies a `Course` graph. The filter runs only on the `course_view` route, and only when the course is published and not `secret`. It runs in both headless and classic portal rendering. The result is encoded with `JSON_HEX_TAG` and related flags, so markup in the values cannot break out of the script tag.",
    "params": [
      {
        "name": "jsonLd",
        "type": "array",
        "desc": "The structured-data graph. Empty by default."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\BaseSpace",
        "desc": "The course, loaded as a base space."
      },
      {
        "name": "data",
        "type": "array",
        "desc": "The render payload so far, including the resolved title, description and featured image."
      }
    ],
    "returns": "`array`: JSON-encoded into an `application/ld+json` script tag. An empty array prints nothing.",
    "related": [
      "fluent_community/feed_view_json_ld",
      "fluent_community/portal_head_meta"
    ]
  },
  "fluent_community/course_welcome_banner": {
    "summary": "Filters the welcome banner shown on a course, per audience.",
    "details": "When the banner for that view is not enabled, the function returns `null` before the filter runs. Callbacks therefore see only enabled banners. The raw Markdown `description` has been removed, and the rendered version is kept. For the `not_enrolled` view, the `allowClose` flag is removed too, so members who are not enrolled cannot dismiss that banner.",
    "params": [
      {
        "name": "banner",
        "type": "array",
        "desc": "The banner settings for this view."
      },
      {
        "name": "view",
        "type": "string",
        "desc": "Either `enrolled` or `not_enrolled`."
      },
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course."
      }
    ],
    "returns": "The banner settings array, or `null` to show no banner.",
    "related": [
      "fluent_community/get_course_welcome_banner_settings",
      "fluent_community/update_course_welcome_banner_settings"
    ]
  },
  "fluent_community/courses_api_response": {
    "summary": "Filters the course directory response shown to members.",
    "details": "Each course in the list has already been through the by-reference `fluent_community/course` action. That action is the better place to change single courses. `course_categories` is filled only when the request sets `with_categories`.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "`courses` (a paginated set) and `course_categories`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/course",
      "fluent_community/all_courses_api_response"
    ]
  },
  "fluent_community/create_invitation_link": {
    "summary": "Filters the invitation record that a new shareable space invite link creates.",
    "details": "Core supplies no default. The filter starts at `null` and the free plugin has no callback. Without Pro, the create invite link endpoint returns \"Something went wrong\". Pro answers at priority 1 with `InvitationService::createLinkInvite()`. If you return a `WP_Error`, the moderator sees its message. Any falsy value gives the generic error. The controller then calls `getAccessUrl()` on the value you return.",
    "params": [
      {
        "name": "invitation",
        "type": "mixed",
        "desc": "The invitation to create. `null` on entry."
      },
      {
        "name": "invitationData",
        "type": "array",
        "desc": "The sanitized payload after `array_filter()`: `user_id`, `space_id`, `title`, and `limit` and `expire_date` when they are not empty. The empty `email` key is always removed."
      }
    ],
    "returns": "`\\FluentCommunity\\Modules\\Auth\\Classes\\Invitation`: a saved record with a `getAccessUrl()` method. Return a `WP_Error` to fail with a message, or a falsy value to fail with the generic error.",
    "related": [
      "fluent_community/invitation_link_created"
    ]
  },
  "fluent_community/create_post_default_space": {
    "summary": "Filters the space that the post composer selects in advance.",
    "details": "The value reaches the portal as `portal_vars.default_post_space` and is a space slug. The composer uses it only on the all-feeds and profile-feeds routes, and only when no space is chosen yet. It also uses it only if the slug is in the list of spaces the viewer may post in. The composer ignores an invalid or inaccessible slug and shows no error. The special slug `__self__post__` selects the viewer's own profile.",
    "params": [
      {
        "name": "spaceSlug",
        "type": "string",
        "desc": "Slug of the space to select in advance. Empty by default."
      }
    ],
    "returns": "`string`: a space slug, or an empty string for no default.",
    "related": [
      "fluent_community/portal_vars"
    ]
  },
  "fluent_community/created_user_role": {
    "summary": "Filters the WordPress role of accounts that FluentCommunity creates for existing contacts.",
    "details": "The filter covers less than its name suggests. Only `ProfileHelper::createWpUser()` reads it. That method serves the FluentForms integration and these Pro features: bulk member and student imports, FluentCRM tag resolution and manual certificates. Portal signup goes through `Modules/Auth/AuthHelper` and does not reach this filter. So this filter does not change the role of members who register themselves. The method passes the value straight to `wp_insert_user()` and does not check it against registered roles.",
    "params": [
      {
        "name": "role",
        "type": "string",
        "desc": "The role slug. `subscriber` by default."
      },
      {
        "name": "userData",
        "type": "array",
        "desc": "The account data the caller supplied: `email`, `full_name`, `password`, `username`."
      }
    ],
    "returns": "`string`: a role slug. An unregistered slug leaves the user with no capabilities."
  },
  "fluent_community/crm_tagging_config_api_response": {
    "summary": "Filters the payload of the FluentCRM tagging settings screen.",
    "details": "`crm_tags` is an empty array when FluentCRM is not installed, and `has_fluentcrm` tells the form which case applies. When `settings.tagging_maps` and `settings.linked_maps` have no entries, core casts them to empty objects. They then serialise as `{}`, not `[]`, and the Vue form can assign into them. Keep that if you rebuild them.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "`settings`, `spaceGroups`, `crm_tags`, `has_fluentcrm`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body."
  },
  "fluent_community/custom_order_by": {
    "summary": "Applies a custom sort to the post query for an order key that the built-in sorts do not handle.",
    "details": "The filter runs only for keys you add through `fluent_community/post_order_options`. Before the filter, the scope sorts any key outside that list by newest first. Each of the seven built-in keys has its own branch, which returns before the filter. Your callback receives the query builder and must return a builder. If it returns nothing, the caller gets `null` where it expects a query. Apply ordering only. A `where` clause here changes which posts a viewer sees, with no warning.",
    "params": [
      {
        "name": "query",
        "type": "mixed",
        "desc": "The post query builder, with no ordering applied yet."
      },
      {
        "name": "type",
        "type": "string",
        "desc": "The requested sort key."
      }
    ],
    "returns": "The query builder. Any other value breaks the caller, because the caller keeps chaining on it.",
    "related": [
      "fluent_community/post_order_options"
    ]
  },
  "fluent_community/custom_profile_field_types": {
    "summary": "Filters the field types available for custom profile fields.",
    "details": "The map of type slug to label feeds the admin field-type picker. When an admin saves the field definitions, the service accepts only types in this map and saves any other type as `text`. Registering a type here does not give it storage, validation or rendering; you must supply those separately.",
    "params": [
      {
        "name": "fieldTypes",
        "type": "array",
        "desc": "Map of type slug => label (`text`, `textarea`, `number`, `date`, `select`, `radio`, `url`, `multiselect`)."
      }
    ],
    "returns": "The field type map."
  },
  "fluent_community/customization_settings": {
    "summary": "Filters the portal customisation settings: layout, header, sidebar and post-composer preferences.",
    "details": "Core applies it after it merges the stored values over the defaults. The free-edition lockdown runs after the filter. On a site without Pro, core then overwrites `show_powered_by`, `affiliate_id`, `rich_post_layout`, `member_list_layout` and `enable_sidebar_toggle`. So filtering those five keys has no effect there. Core keeps the result in a static variable for the rest of the request. So the filter runs once, and a callback registered too late may never run.",
    "params": [
      {
        "name": "settings",
        "type": "array",
        "desc": "Customisation values such as `dark_mode`, `default_theme_mode`, `fixed_page_header`, `fixed_sidebar`, `default_feed_layout`, `max_media_per_post`, `post_title_pref`."
      }
    ],
    "returns": "`array`: the settings map. Core reads single keys with `Arr::get()`, so a missing key reads as null.",
    "related": [
      "fluent_community/customization_settings_api_response",
      "fluent_community/has_color_scheme"
    ]
  },
  "fluent_community/customization_settings_api_response": {
    "summary": "Filters the customisation settings returned to the admin settings screen.",
    "details": "It shows what `fluent_community/customization_settings` produced, including the free-edition overrides. So the administrator sees the values the portal actually uses. Filtering it changes the settings form, not the behaviour. The save endpoint sanitises the submitted values and keeps only known keys either way.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "A single `settings` key."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/customization_settings"
    ]
  },
  "fluent_community/date_time_i18n": {
    "summary": "Filters the date and time localisation strings passed to the portal front end.",
    "details": "The payload reaches the front end as `fluentComAdmin.dateTime18n`. The `weekdays`, `months`, `weekdaysShort`, `monthsShort` and `weekdaysMin` entries are lists joined with `_`. `src/app.js` splits them on `_` to build the Day.js locale. Keep both the separator and the order, or dates get the wrong labels. `relativeTime` and `relativeTimeMobile` are Day.js relative-time formats. `start_of_week` is the WordPress `start_of_week` option as an integer. The text values are already translated through the `fluent-community` text domain. The Element Plus locale strings (`pagination`, `table`, `datepicker` and others) are in the separate `el_i18n` key, and this filter does not see them.",
    "params": [
      {
        "name": "strings",
        "type": "array",
        "desc": "The localisation payload, with the keys described above."
      }
    ],
    "returns": "`array`: the payload, with the existing keys kept. Core does not fill in missing keys.",
    "related": [
      "fluent_community/portal_vars"
    ]
  },
  "fluent_community/default_avatar": {
    "summary": "Filters the avatar URL used when a member has no usable profile image.",
    "details": "The default value depends on the call site. When Gravatar is off, it is the bundled `placeholder.png`. When Gravatar is on, it is a `ui-avatars.com` URL that `XProfile::getAvatarAttribute()` passes to `get_avatar_url()` as the `default` parameter. A falsy return is not safe everywhere. `XProfile::getAvatarAttribute()` falls back to the bundled placeholder. `User::getPhotoAttribute()` returns your value as it is. On the Gravatar path, `XProfile::getAvatarAttribute()` caches the resolved URL per user for a week. So existing members do not see a change at once.",
    "params": [
      {
        "name": "avatarUrl",
        "type": "string",
        "desc": "The default avatar URL for this context."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "The user whose avatar the code resolves."
      }
    ],
    "returns": "`string`: an absolute image URL. In `XProfile`, a falsy return falls back to the bundled placeholder image."
  },
  "fluent_community/default_course_email_notification": {
    "summary": "Sets the default subject and message of course section notification emails.",
    "details": "The editor starts a section's notification from this template. A section that has its own saved text keeps it. The default text uses the smart codes from `fluent_community/course_smart_codes`. The shipped message depends on the base plugin. With the shared email layout it is one line, and the email lists the lessons itself. Without the layout it is the longer text that carries the section link.",
    "params": [
      {
        "name": "notification",
        "type": "array",
        "desc": "Default template with `subject` and `message` keys."
      }
    ],
    "returns": "The default notification array.",
    "related": [
      "fluent_community/course_smart_codes"
    ]
  },
  "fluent_community/default_profile_tab_route": {
    "summary": "Filters which tab a member profile opens on.",
    "details": "The value reaches the portal as `portal_vars.default_profile_tab`. The portal looks it up in a fixed map of tab keys: `about`, `posts`, `spaces`, `comments` and `courses`. It ignores any other value, and the profile opens on the default tab. The portal redirects with `router.replace`, so the profile URL changes after the page loads.",
    "params": [
      {
        "name": "tab",
        "type": "string",
        "desc": "One of `about`, `posts`, `spaces`, `comments`, `courses`. Empty by default."
      }
    ],
    "returns": "`string`: a known tab key, or an empty string to keep the default tab.",
    "related": [
      "fluent_community/portal_vars"
    ]
  },
  "fluent_community/default_redirect_url": {
    "summary": "Filters the fallback destination written into the FluentAuth login form.",
    "details": "It applies only when FluentAuth renders the login form and the query string has no `redirect_to`. Core escapes the value into a hidden `fcom_redirect` field. After login, core validates that field with `wp_validate_redirect()` against the portal base. So an off-site URL is replaced with the portal base URL.",
    "params": [
      {
        "name": "redirectUrl",
        "type": "string",
        "desc": "The default destination: the portal base URL."
      }
    ],
    "returns": "`string`. A URL. Core validates it against the portal base before use.",
    "related": [
      "fluent_community/auth/after_login_redirect_url"
    ]
  },
  "fluent_community/default_theme_mode": {
    "summary": "Filters the theme mode a visitor sees before they choose one.",
    "details": "Core checks the stored setting against `light`, `dark` and `system` before the filter runs. It does not check the value you return. Any other value goes to the front end as is, and the pre-paint script then shows light. At runtime the host-theme cookie wins first, then the viewer's own stored pick, then this value. So it only affects visitors who have not chosen yet.",
    "params": [
      {
        "name": "mode",
        "type": "string",
        "desc": "`light`, `dark` or `system`. `light` by default."
      }
    ],
    "returns": "`string`: one of `light`, `dark`, `system`. Unknown values behave as `light`.",
    "related": [
      "fluent_community/has_color_scheme",
      "fluent_community/general_portal_vars"
    ]
  },
  "fluent_community/delete_remote_media_{this}": {
    "summary": "Asks a storage driver to delete a media file that it holds, named after the driver.",
    "details": "The suffix is `$media->driver`, so Pro cloud storage listens on `fluent_community/delete_remote_media_s3`. It is the else branch of `Media::deleteFile()`, which runs when a media row is deleted. Core deletes local files directly, and they never reach a hook. Nothing checks that a handler exists. A media row on a driver without a handler loses its database row, and the remote file stays.",
    "params": [
      {
        "name": "media",
        "type": "\\FluentCommunity\\App\\Models\\Media",
        "desc": "The media row whose remote file should be removed."
      }
    ],
    "related": [
      "fluent_community/media_public_url_{this}",
      "fluent_community/handle_remove_bulk_media"
    ]
  },
  "fluent_community/digest_email_body": {
    "summary": "Sets the complete HTML body of a digest email.",
    "details": "This is the last digest hook before the mailer gets the email. The logo, the footer, the signed notification preferences link and the `fluent_community/digest_notification/email_sections` HTML are already in place. A marker comment that got section HTML is gone; a marker whose section was empty is still in the HTML. The filter runs once for every member who gets a digest. It does not run when the digest has nothing to send.",
    "params": [
      {
        "name": "emailBody",
        "type": "string",
        "desc": "The complete HTML body."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The recipient."
      }
    ],
    "returns": "`string`. Core sends the HTML body as it is.",
    "related": [
      "fluent_community/digest_email_subject",
      "fluent_community/digest_notification/email_sections"
    ]
  },
  "fluent_community/digest_email_subject": {
    "summary": "Sets the subject line of a digest email.",
    "details": "The default subject is `Your week in {community name}`, or the admin's own subject text when one is set. The third argument is the member's unread notification count, so you can add it without counting again. The filter runs once per recipient.",
    "params": [
      {
        "name": "emailSubject",
        "type": "string",
        "desc": "The composed subject line."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The recipient."
      },
      {
        "name": "notificationCount",
        "type": "int",
        "desc": "Unread notifications since the member's last digest, at most 10."
      }
    ],
    "returns": "`string`. The subject line.",
    "related": [
      "fluent_community/digest_email_body"
    ]
  },
  "fluent_community/digest_notification/email_sections": {
    "page": "emails",
    "summary": "Adds extra HTML to a member's digest email.",
    "details": "This is the only one of the four section filters with two arguments. A digest covers many posts, so there is no single post or comment to pass. Core applies it while it composes one recipient's digest. The email is fully built at that point, logo and footer included. `fluent_community/digest_email_body` sees the finished HTML right after this filter.",
    "params": [
      {
        "name": "sections",
        "type": "array",
        "desc": "`before_content` and `after_content`, both empty strings by default."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The digest recipient."
      }
    ],
    "returns": "`array`. Core reads only `before_content` and `after_content`.",
    "related": [
      "fluent_community/digest_email_body"
    ]
  },
  "fluent_community/disable_duplicate_comment_check": {
    "summary": "Filters whether the duplicate-comment check is skipped for this submission.",
    "details": "By default, the controller rejects a comment with \"No duplicate comment please!\" when its body matches an earlier comment by the same user on the same post. The check runs only when the comment has text, so image-only replies always skip it. Return `true` to skip it. This helps with short replies such as \"thanks\" in busy spaces.",
    "params": [
      {
        "name": "skipCheck",
        "type": "bool",
        "desc": "Whether to skip the duplicate check. `false` by default."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "The commenting user's ID."
      },
      {
        "name": "feedId",
        "type": "int",
        "desc": "The post being commented on."
      }
    ],
    "returns": "`bool`: `true` to allow the duplicate.",
    "related": [
      "fluent_community/rate_limit/comments_per_minute"
    ]
  },
  "fluent_community/disable_duplicate_post_check": {
    "summary": "Filters whether the duplicate-post check is skipped for this submission.",
    "details": "By default, the controller refuses a post with \"No duplicate post please!\" when its trimmed body matches a post by the same author from the last seven days. For a space post, only posts in the same space count. For a profile post, the third argument is `null` and the check covers all the author's posts. The comment check has no time limit but covers one post only.",
    "params": [
      {
        "name": "skipCheck",
        "type": "bool",
        "desc": "Whether to skip the duplicate check. `false` by default."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "The author's user ID."
      },
      {
        "name": "spaceId",
        "type": "int",
        "desc": "The target space ID, or `null` for a profile post."
      }
    ],
    "returns": "`bool`: a truthy value skips the check and allows the duplicate.",
    "related": [
      "fluent_community/disable_duplicate_comment_check"
    ]
  },
  "fluent_community/disable_self_comment_react": {
    "summary": "Filters whether users are blocked from liking their own comments.",
    "details": "The name suggests the block is on by default, but it is not. The default is `false`, so users may like their own comments. Return `true` to block it; the API then returns an error. It applies to comment likes only. Likes on the user's own posts use `fluent_community/disable_self_post_react`.",
    "params": [
      {
        "name": "disabled",
        "type": "bool",
        "desc": "Whether to reject the like. `false` by default, so users may like their own comments."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post the comment belongs to, so the rule can depend on the space."
      }
    ],
    "returns": "`bool`: `true` to reject a like on the user's own comment."
  },
  "fluent_community/disable_self_post_react": {
    "summary": "Filters whether members are blocked from liking their own posts.",
    "details": "The name suggests the block is on by default, but the default is `false`: members may like their own posts. Return `true` to block it. The controller asks the filter only when a member adds a like to a post they wrote. Bookmarks and removals do not reach it. Both REST routes, `react` and `reactions/toggle`, run the same method, so there is one call site.",
    "params": [
      {
        "name": "disabled",
        "type": "bool",
        "desc": "Whether to reject the like. `false` by default."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post being liked, so the rule can depend on the space."
      }
    ],
    "returns": "`bool`: `true` to reject the like with an error.",
    "related": [
      "fluent_community/disable_self_comment_react"
    ]
  },
  "fluent_community/document/local_file_access": {
    "summary": "Fires just before a locally stored document is streamed to the browser.",
    "details": "It runs after the permission check has passed, on the local driver path only. Documents on a cloud storage driver redirect to a signed URL and never reach this action. It fires for inline views as well as downloads. Headers are not sent yet, so a callback can still stop the request. It covers document downloads only, not media gallery items.",
    "params": [
      {
        "name": "document",
        "type": "\\FluentCommunity\\App\\Models\\Media",
        "desc": "The media row being served (`object_source` is `space_document` or `lesson_document`)."
      },
      {
        "name": "forceDownload",
        "type": "string",
        "desc": "The raw `force_download` request value. Empty means PDFs and raster images open inline."
      }
    ]
  },
  "fluent_community/editor_i18n_strings": {
    "summary": "Filters the translated strings passed to the lesson editor's JavaScript.",
    "details": "It is a map keyed by English text. Each key is the source string, and each value is its translation through the `fluent-community` text domain. The editor looks strings up by the English key. If you rename a key, the lookup fails and the editor shows the untranslated text. So change values, not keys.",
    "params": [
      {
        "name": "strings",
        "type": "array",
        "desc": "Source string mapped to translated string."
      }
    ],
    "returns": "`array`: the string map, with the original keys intact.",
    "related": [
      "fluent_community/block_editor_settings"
    ]
  },
  "fluent_community/email_notify_new_posts": {
    "summary": "Action Scheduler task that emails a space's subscribers about one newly published post.",
    "details": "Core schedules it two minutes after a space post is published. It schedules it only when the space has mail subscribers or the post mentions a member who wants mention emails. The handler mails recipients 60 at a time and stores its position in the post's `_last_email_user_id` custom meta. When it runs out of time, it schedules this action again, so the action can fire many times for one post. The handler stops when the post is no longer viewable, for example after a moderator removed it. The argument is the post ID. The handler also accepts a `Feed` model.",
    "params": [
      {
        "name": "feedId",
        "type": "int",
        "desc": "ID of the post to notify about."
      }
    ],
    "related": [
      "fluent_community/space_feed/created",
      "fluent_community/email_notify_users_everyone_tag"
    ]
  },
  "fluent_community/email_notify_users_everyone_tag": {
    "page": "emails",
    "summary": "Action Scheduler task that emails an announcement post to the members of its space.",
    "details": "Core queues it five minutes after a space admin or moderator publishes a post with the everyone tag. It ignores the per-space post subscriptions. It honours the announcement email preference: a member who turned announcement emails off is skipped, unless they turned them back on for this space. The handler mails 100 members per batch and passes its position in the second argument. It queues itself again when it runs out of time, so it fires many times for one post. It stops at once when the post is gone or no longer viewable, or when the matching `space_feed/created` notification row is missing. `fluent_community/announcement_email/hold` can stop any batch.",
    "params": [
      {
        "name": "feedId",
        "type": "int",
        "desc": "ID of the post to announce."
      },
      {
        "name": "lastSendUserId",
        "type": "int",
        "desc": "Highest recipient ID already mailed; 0 on the first batch."
      }
    ],
    "related": [
      "fluent_community/feed/scheduling_everyone_tag",
      "fluent_community/email_notify_new_posts"
    ]
  },
  "fluent_community/email_settings_api_response": {
    "summary": "Filters the data that the email notification settings screen loads.",
    "details": "When no email logo is set, core adds the general site logo as `global_logo`, so the form can preview a fallback. The two are separate keys, and only `logo` is saved. Saving the form with a changed digest day or time unschedules every pending digest run. A callback that rewrites those values in this response can therefore change the Action Scheduler queue when the admin saves.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "A single `email_settings` key."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`. The response body.",
    "related": [
      "fluent_community/verified_email_senders"
    ]
  },
  "fluent_community/enqueue_global_assets": {
    "summary": "Fires when the portal's shared stylesheet and script bundle are enqueued.",
    "details": "Core's own callback does the enqueueing. So this hook does not tell you that the assets are already registered; it is the place to attach dependent assets. If you depend on `fluent_community_global` or `portal_general`, register at a later priority. `$useDefaultTheme` is false only for the Gutenberg block when the author turns off the built-in theme. In that case core skips `theme-default.css`.",
    "params": [
      {
        "name": "useDefaultTheme",
        "type": "bool",
        "desc": "Whether the bundled default theme stylesheet loads along with the global one."
      }
    ]
  },
  "fluent_community/error_page_custom_css": {
    "summary": "Filters CSS added to the standalone error page.",
    "details": "The error page is the minimal document shown, for example, for a pending join request, a deactivated account or a denied role. It loads none of the portal stylesheets, so this filter is its only styling hook. The default is an empty string. Core runs the return value through `wp_strip_all_tags()` and prints it inside a `<style>` block. So any markup in it is dropped, not escaped.",
    "params": [
      {
        "name": "css",
        "type": "string",
        "desc": "CSS to inline. Empty by default."
      }
    ],
    "returns": "`string`: CSS text. An empty or falsy value leaves out the `<style>` block."
  },
  "fluent_community/features_api_response": {
    "summary": "Filters the payload of the feature-flag screen.",
    "details": "Before the filter runs, core replaces the Giphy API key with the placeholder `FCOM_ENCRYPTED_DATA_KEY`. So the real key never reaches the client; do not put it back. `addOns` describes the modules that can be turned on, and several of them need Pro. Turning a flag off here changes only the form. The modules themselves read `Utility::getFeaturesConfig()` at boot.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "`features` (the flag map, with the Giphy key masked) and `addOns`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body."
  },
  "fluent_community/feed/before_deleted": {
    "summary": "Fires just before a post row is deleted, while its related rows can still be read.",
    "details": "This is the last point where you can still query the post's comments, reactions, activities, media and notifications. Core's `CleanupHandler` uses this point to delete those related rows. Pro's scheduler uses it to cancel a pending `fluent_community/feed/scheduled_publish` job. Besides the delete endpoint, two bulk jobs fire it for each post: space deletion (`SpaceDeletionService`) and the member content purge (`MemberContentPurgeService`). After the post is gone, `fluent_community/feed/deleted` fires with only the integer ID.",
    "params": [
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post about to be deleted."
      }
    ],
    "related": [
      "fluent_community/feed/media_deleted"
    ]
  },
  "fluent_community/feed/cast_survey_vote": {
    "summary": "Fires when a member casts one or more new votes in a survey post.",
    "details": "It fires only when the ballot has at least one option the member had not already voted for. So changing a vote fires it, and removing every vote does not. The `Reaction` rows are already written. The counts in the post's `meta.survey_config` are updated after the hook. So if a callback reads the post again, it gets old counts. The first argument holds only the newly added option slugs, not the full ballot.",
    "params": [
      {
        "name": "newSyncIndexes",
        "type": "array",
        "desc": "Option slugs newly voted for; votes the member already had are left out."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The survey post."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the voter."
      }
    ],
    "related": [
      "fluent_community/feed/updated_survey_config",
      "fluent_community/survey_config_response"
    ]
  },
  "fluent_community/feed/created": {
    "summary": "Fires after a post is saved and goes live, once its media is attached.",
    "details": "Core fires it from `FeedsController::store()` and `FeedsHelper::createFeed()`. Pro fires it again when a scheduled post goes live and when a moderator approves a held post. So a post can reach this hook by more than one path, but only once each time it goes live. On the `store()` path, posts saved as `published` or `unlisted` fire it. Posts saved as `scheduled`, `pending` or another status fire `fluent_community/feed/scheduled` or `fluent_community/feed/new_feed_{status}` instead. `FeedsHelper::createFeed()` fires it without checking the status. Core uses it to write the activity row and to send mention notifications.",
    "params": [
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The saved post, with media rows already linked."
      }
    ],
    "related": [
      "fluent_community/space_feed/created",
      "fluent_community/feed/updated",
      "fluent_community/feed/before_deleted"
    ]
  },
  "fluent_community/feed/deleted": {
    "summary": "Fires after a post row is deleted, with only its ID.",
    "details": "The model is gone at this point, so capture what you need in `fluent_community/feed/before_deleted`. Pro uses this hook to remove moderation reports filed against the post. The delete endpoint fires it. Space deletion (`SpaceDeletionService`) and the member content purge (`MemberContentPurgeService`) also fire it once for each post they delete.",
    "params": [
      {
        "name": "feedId",
        "type": "int",
        "desc": "ID of the deleted post."
      }
    ],
    "related": [
      "fluent_community/feed/before_deleted"
    ]
  },
  "fluent_community/feed/filterable_statuses": {
    "summary": "Filters which post statuses a caller may request by name in the feed listing.",
    "details": "The default is an empty array, so core accepts no status filter. The free plugin always uses the default scope, which follows moderation rules. Pro adds `published`, `unlisted`, `pending` and `scheduled`. The controller matches the requested status with a strict `in_array()`, so return plain strings. Only moderators, and members viewing their own profile feed, can use a status filter. Everyone else gets the default scope with no error.",
    "params": [
      {
        "name": "statuses",
        "type": "array",
        "desc": "Allowed status strings. Empty by default."
      }
    ],
    "returns": "`array`: a flat list of status strings, compared strictly with the requested `status`.",
    "related": [
      "fluent_community/feed/save_status"
    ]
  },
  "fluent_community/feed/just_created_type_{formContentType}": {
    "summary": "Fires right after a post of a given content type is saved.",
    "details": "The suffix is the `content_type` value sent with the request. So the names in use are `fluent_community/feed/just_created_type_document` and `..._survey`. It fires only when the request has a non-empty `content_type`. It fires right after `fluent_community/feed_mentioned` and before media is attached. It also fires before the status branches, so a post held for moderation reaches it too. Pro's Document Library uses it to link uploaded documents to the new post.",
    "params": [
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post that was just saved."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The raw request payload, including the fields for that type."
      }
    ],
    "related": [
      "fluent_community/feed/new_feed_data_type_{formContentType}",
      "fluent_community/feed/updating_content_type_old_{existingContentType}"
    ]
  },
  "fluent_community/feed/media_deleted": {
    "summary": "Asks core to detach and clean up one or more media rows of a post.",
    "details": "Despite the name, it is a request to clean up. It does not report a delete that already happened. Core's `CleanupHandler::handleMediaDelete()` does the work and queues the files for removal. A single lesson document goes to the lesson-specific path instead. The only callers are in the Pro document library, which passes documents that are replaced or removed. Core itself never fires it. Removing a post's preview image does not fire it either.",
    "params": [
      {
        "name": "media",
        "type": "mixed",
        "desc": "Either a single `\\FluentCommunity\\App\\Models\\Media` model or a collection of them."
      }
    ],
    "related": [
      "fluent_community/remove_medias_by_url"
    ]
  },
  "fluent_community/feed/new_feed_data": {
    "summary": "Filters the attribute array that a new post is created from.",
    "details": "This is the main filter before a post is saved. Both `FeedsController::store()` and `FeedsHelper::createFeed()` apply it. At this point `message_rendered`, `meta` and the mention IDs are set, and media is resolved. So a change to `message` alone does not change what readers see. Return a `WP_Error` to stop the save. The controller sends its message and error data to the client; `FeedsHelper::createFeed()` returns it to the caller. Pro's moderation and post-scheduling handlers both use this filter. The scheduling handler sets `status` to `scheduled`.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The attributes to create the post with: `message`, `message_rendered`, `status`, `space_id`, `content_type`, `meta` and others."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload. It holds `is_admin` on the controller path."
      }
    ],
    "returns": "`array`: the attribute map, or a `WP_Error` to reject the post.",
    "related": [
      "fluent_community/feed/new_feed_data_type_{formContentType}",
      "fluent_community/feed/update_feed_data"
    ]
  },
  "fluent_community/feed/new_feed_data_type_{formContentType}": {
    "summary": "Filters a new post's attributes for one content type, after `fluent_community/feed/new_feed_data`.",
    "details": "The controller applies it right after the generic filter, and only when the request has a non-empty `content_type`. The names in use are `fluent_community/feed/new_feed_data_type_document` and `..._survey`. It follows the same `WP_Error` rule as the generic filter. The Document Library uses that to reject a post whose documents fail validation. The Document Library registers at priority 1, so it runs before other callbacks.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The attributes to create the post with, as the generic filter returned them."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the attribute map, or a `WP_Error` to reject the post.",
    "related": [
      "fluent_community/feed/new_feed_data"
    ]
  },
  "fluent_community/feed/new_feed_response": {
    "summary": "Filters the response returned after a post is created.",
    "details": "The controller applies it when the post goes live and when moderation holds the post. It does not apply it to a scheduled post: that branch returns early with an unfiltered payload that holds `scheduled_at`. The `message` key is the text the composer shows. Pro changes it for unlisted posts and for posts that moderation holds. Most response filters pass the request data second. This one passes the `Feed` model second and the request data third.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "Response payload: `feed`, `message`, `last_fetched_timestamp`."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post that was created."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/feed/update_feed_response",
      "fluent_community/feed/patch_feed_response"
    ]
  },
  "fluent_community/feed/new_feed_{feed}": {
    "summary": "Fires for a new post that did not go live; the suffix is the post status.",
    "details": "The real names are `fluent_community/feed/new_feed_pending`, `..._draft` and so on. It fires only when the saved status is neither `published` nor `unlisted`. It never fires for `scheduled`, because `fluent_community/feed/scheduled` handles that status earlier. In practice `pending` is the case in use: Pro's moderation handler listens on it to attach the flag record to a held post. Posts that go live fire `fluent_community/feed/created` instead.",
    "params": [
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The saved post, with its status that is not live."
      }
    ],
    "related": [
      "fluent_community/feed/created",
      "fluent_community/feed/scheduled"
    ]
  },
  "fluent_community/feed/patch_feed_response": {
    "summary": "Filters the response of the small post-patch endpoint.",
    "details": "The patch endpoint changes only `is_sticky`, `priority` and `comments_disabled`, plus `status` for the list/unlist toggle. Only moderators may set `is_sticky` and `priority`; other callers can set `comments_disabled` only. Only global community moderators can list or unlist, and only between `published` and `unlisted`. The `feed` in the payload is the raw model, not a transformed post. So it does not hold the interaction and permission keys that the SPA gets elsewhere. The controller applies the filter even when nothing changed.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "Response payload: `feed` (raw model) and `message`."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post after the patch."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/feed/update_feed_response"
    ]
  },
  "fluent_community/feed/react_added": {
    "summary": "Fires when a like is stored on a post.",
    "details": "Only likes fire it. Bookmarks use the same endpoint but skip the counter update and the hook. The REST routes `POST /feeds/{id}/react` and `POST /feeds/{id}/reactions/toggle` both run `ReactionController::addOrRemovePostReact()`. So there is one call site, and a request fires the hook once. The reaction's `xprofile` relation is loaded before the hook runs.",
    "params": [
      {
        "name": "react",
        "type": "\\FluentCommunity\\App\\Models\\Reaction",
        "desc": "The stored reaction row, with `xprofile` loaded."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post that was liked, with the increased count already saved."
      }
    ],
    "related": [
      "fluent_community/feed/react_removed",
      "fluent_community/comment/react_added"
    ]
  },
  "fluent_community/feed/react_removed": {
    "summary": "Fires when a like is removed from a post.",
    "details": "It passes the post only. The reaction row is already deleted, so you cannot tell from here which user removed the like. Bookmarks do not fire it, the same as on the add side. It fires only when this request deleted a row. The lower `reactions_count` is already saved, and the post's `updated_at` is unchanged.",
    "params": [
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post, with the lower count already saved."
      }
    ],
    "related": [
      "fluent_community/feed/react_added"
    ]
  },
  "fluent_community/feed/rescheduled": {
    "summary": "Fires after a scheduled post is moved to a new publish time.",
    "details": "It fires only for posts still in `scheduled` status, and only when the new time is more than 30 minutes from now. The Action Scheduler job has already been removed and queued again at the new UTC time. Publishing a scheduled post early does not fire this hook. That path fires `fluent_community/feed/created`, and `fluent_community/space_feed/created` for space posts.",
    "params": [
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The rescheduled post, with the new `scheduled_at` saved."
      }
    ],
    "related": [
      "fluent_community/scheduled_posts_api_response"
    ]
  },
  "fluent_community/feed/save_status": {
    "summary": "Filters the status that a post is about to be saved with.",
    "details": "There are three call sites with different inputs. On create, the incoming value is always `published` and the third argument is `null`. On update, the filter runs only when a moderator sends a `status` among `published`, `unlisted`, `scheduled` and `pending`. In the patch endpoint, it runs only when a global moderator lists or unlists a `published` or `unlisted` post. On update and patch, the incoming value is the requested status. A request for `unlisted` passes the post's current status instead. The third argument is the existing post. Pro uses the filter to apply `unlisted`. The controller writes the returned string to the column without validation.",
    "params": [
      {
        "name": "status",
        "type": "string",
        "desc": "The status to save. `published` on create."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload, including the requested `status`."
      },
      {
        "name": "existingFeed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post being edited, or `null` on create."
      }
    ],
    "returns": "`string`: the status. Core does not check it against a list, so an unknown value is stored and hides the post.",
    "related": [
      "fluent_community/feed/filterable_statuses",
      "fluent_community/feed/new_feed_{feed}"
    ]
  },
  "fluent_community/feed/scheduled": {
    "summary": "Fires when a new post is saved with the `scheduled` status.",
    "details": "The controller checks for it before the live and not-live branches. So a scheduled post fires neither `fluent_community/feed/created` nor `fluent_community/feed/new_feed_{status}`. Core does not publish the post later. Pro's `SchedulePostHandler` listens here and queues `fluent_community/feed/scheduled_publish` for the scheduled time. `fluent_community/feed/created` runs when that job publishes the post. Without Pro, the post stays scheduled.",
    "params": [
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The scheduled post; `scheduled_at` is set."
      }
    ],
    "related": [
      "fluent_community/feed/scheduled_publish",
      "fluent_community/feed/created"
    ]
  },
  "fluent_community/feed/scheduled_publish": {
    "summary": "Action Scheduler job that publishes one scheduled post when its time comes.",
    "details": "Pro only. Pro queues it in the `fluent-community` group with the post ID as its only argument. Pro removes it when the post is rescheduled, published early or deleted, so each post has at most one pending job. The handler sets the status to `published` and fires `fluent_community/feed/created`.",
    "params": [
      {
        "name": "feedId",
        "type": "int",
        "desc": "ID of the post to publish."
      }
    ],
    "related": [
      "fluent_community/feed/scheduled"
    ]
  },
  "fluent_community/feed/scheduling_everyone_tag": {
    "summary": "Fires just before the announcement email for a space post is queued.",
    "details": "It fires only for a space post with `meta.send_announcement_email` set to `yes`, when announcement emails are turned on. The author must also be an admin or moderator of the space. Core uses it as a marker more than an event. `EmailNotificationHandler` calls `did_action()` on it and then skips the normal per-subscriber post email. So the post is not emailed twice. Right after the hook, core schedules `fluent_community/email_notify_users_everyone_tag` for five minutes later.",
    "params": [
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post that sends the announcement."
      }
    ],
    "related": [
      "fluent_community/email_notify_users_everyone_tag",
      "fluent_community/email_notify_new_posts"
    ]
  },
  "fluent_community/feed/update_data": {
    "summary": "Filters a post's attributes for the last time before an edit is saved.",
    "details": "Do not confuse it with `fluent_community/feed/update_feed_data`, a different filter earlier in the same method. This one runs after content-type handling, the `meta.last_edited` stamp and any space move. It runs right before `fill()` and `save()`. So what it returns is what the row gets, and what the `$dirty` map of `fluent_community/feed/updated` reports. It has no `WP_Error` path, unlike the earlier filter. A returned `WP_Error` would be filled onto the model.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The attributes about to be written."
      },
      {
        "name": "existingFeed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post as it is stored now."
      }
    ],
    "returns": "`array`: the attribute map. It must be an array; there is no error rule here.",
    "related": [
      "fluent_community/feed/update_feed_data",
      "fluent_community/feed/updated"
    ]
  },
  "fluent_community/feed/update_feed_data": {
    "summary": "Filters an edited post's attributes early in the update flow.",
    "details": "It is the update-side partner of `fluent_community/feed/new_feed_data`. The controller applies it before content-type handling and before a space move. Return a `WP_Error` to reject the edit. Later code in the method can still overwrite what you set here, mainly `content_type`, `space_id` and `meta.last_edited`. For the final say, use `fluent_community/feed/update_data`.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The attributes for the edit, including `message`, `message_rendered` and `meta`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload. It holds `is_admin`."
      }
    ],
    "returns": "`array`: the attribute map, or a `WP_Error` to reject the edit.",
    "related": [
      "fluent_community/feed/update_data",
      "fluent_community/feed/new_feed_data"
    ]
  },
  "fluent_community/feed/update_feed_data_type_{filterType}": {
    "summary": "Filters an edited post's attributes for each content type whose update rules apply.",
    "details": "The controller runs it for the post's stored type and for the requested type, once each when they differ. So a changed `content_type` cannot skip the stored type's rules. A request that leaves `content_type` out runs the stored type only. Pro listens on `..._document`. Types that are empty or `text` are skipped. A stored `document` type is also skipped, because documents are settled before this point. So a document post that loses its documents and becomes `text` runs no filter. A survey post edited into `text` still runs `..._survey`. It passes a third argument, unlike the create-side filter. Return a `WP_Error` to reject the edit. The Document Library uses that to refuse an edit with invalid documents.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The attributes for the edit."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      },
      {
        "name": "existingFeed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post as it is stored now."
      }
    ],
    "returns": "`array`: the attribute map, or a `WP_Error` to reject the edit.",
    "related": [
      "fluent_community/feed/new_feed_data_type_{formContentType}",
      "fluent_community/feed/updating_content_type_old_{existingContentType}"
    ]
  },
  "fluent_community/feed/update_feed_response": {
    "summary": "Filters the response returned after a post is edited.",
    "details": "The controller always applies it at the end of the update endpoint. It also runs when the edit changed nothing and `fluent_community/feed/updated` did not fire. The `feed` value is the fully transformed post, the same shape that the listing endpoints return.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload: `feed` and `message`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/feed/new_feed_response"
    ]
  },
  "fluent_community/feed/updated": {
    "summary": "Fires after an existing post is saved with at least one changed column.",
    "details": "It does not fire when the save changed no attributes, so an edit that changes nothing is silent. The two call sites pass different change sets. The full editor in `FeedsController::update()` can change any column. `patchFeed()` changes only `is_sticky`, `priority`, `comments_disabled`, and `status` for the list/unlist toggle. Media and topic changes are saved before the hook runs, but `$dirty` does not show them.",
    "params": [
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post after saving."
      },
      {
        "name": "dirty",
        "type": "array",
        "desc": "The changed attributes, keyed by column name, as `getDirty()` returned them."
      }
    ],
    "related": [
      "fluent_community/feed/created"
    ]
  },
  "fluent_community/feed/updated_survey_config": {
    "summary": "Filters a survey's configuration after vote counts are calculated again and before it is stored.",
    "details": "Core writes the returned array straight into the post's `meta.survey_config` and saves it. So this filter changes stored data: changing `options[*].vote_counts` here changes the stored counts. It runs on every ballot, including one that only removes votes. For a change that only affects display, use `fluent_community/survey_config_response`. That filter runs later and is not stored.",
    "params": [
      {
        "name": "surveyConfig",
        "type": "array",
        "desc": "The survey configuration, including `options` with new `vote_counts`, and `end_date`."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The survey post."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the voter."
      }
    ],
    "returns": "`array`: the configuration, written as it is to `meta.survey_config`.",
    "related": [
      "fluent_community/survey_config_response",
      "fluent_community/feed/cast_survey_vote"
    ]
  },
  "fluent_community/feed/updating_content_type_old_{existingContentType}": {
    "summary": "Fires when an edit changes a post's content type; the suffix is the old type.",
    "details": "For example, a document post changed back to text fires `fluent_community/feed/updating_content_type_old_document`. The controller compares the request's `content_type` with the stored type as strings. So a request without `content_type` also fires it, with an empty `$newContentType`, unless the stored type is empty too. It runs before the post is saved. So a callback can clean up the old type's attachments while they are still linked. Pro's Document Library does that. Nothing fires for the new type; use `fluent_community/feed/update_feed_data_type_{newContentType}` for that side.",
    "params": [
      {
        "name": "existingFeed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post as it is stored, before the update."
      },
      {
        "name": "newContentType",
        "type": "string",
        "desc": "The content type it changes to."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The raw request payload."
      }
    ],
    "related": [
      "fluent_community/feed/update_feed_data_type_{filterType}"
    ]
  },
  "fluent_community/feed/uploaded_feed_medias": {
    "summary": "Filters the media models found for a post while its metadata is prepared.",
    "details": "`FeedsHelper::processFeedMetaData()` applies it as its last step, on create and on update. Earlier branches return before it and skip the filter: a Giphy preview, a video or HTML embed, and uploaded `media_images`. The controller then links each returned model to the post. It sets `feed_id`, `is_active` and `object_source` and saves the model. So every entry must be a `Media` model that can be saved. The core FluentPlayer integration uses the filter to add FluentPlayer video and audio rows.",
    "params": [
      {
        "name": "medias",
        "type": "array",
        "desc": "The `Media` models found for this post."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: a flat list of `Media` models."
  },
  "fluent_community/feed_api_response": {
    "summary": "Filters the single-post response, for both the read view and the edit view.",
    "details": "`getFeedBySlug()` applies it at two points, and `getFeedById()` calls `getFeedBySlug()`. So every single-post fetch passes through it. The payload shape changes. With `context=edit` it is `{ feed }`, built by `FeedsHelper::transformForEdit()`. Otherwise it is `{ feed, execution_time }`, built by `transformFeed()`. Check which shape you have before you read the feed object.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload: `feed`, plus `execution_time` on the read path."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters, including `context`."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/feeds_api_response",
      "fluent_community/rendering_feed_model"
    ]
  },
  "fluent_community/feed_general_config": {
    "summary": "Filters the shared configuration used while posts are transformed for output.",
    "details": "The two call sites pass different trailing arguments. `transformFeed()` passes one `Feed` and the current user ID. `transformFeedsCollection()` passes the whole collection and an array of post IDs. Use the `is_collection` key in the config to tell them apart, not the argument types. For logged-in viewers, a value you set for `interactions` has no effect. The collection path overwrites it for each post from reactions it loaded earlier. The single path overwrites it fully.",
    "params": [
      {
        "name": "config",
        "type": "array",
        "desc": "Transform config: `user_id`, `interactions`, `comment_like_ids`, `is_collection`."
      },
      {
        "name": "feed",
        "type": "mixed",
        "desc": "A single `Feed` model, or the `Collection` of posts on the collection path."
      },
      {
        "name": "context",
        "type": "mixed",
        "desc": "The current user ID on the single path, or the array of post IDs on the collection path."
      }
    ],
    "returns": "The config array. Keep `is_collection` as it is, because the transformer branches on it.",
    "related": [
      "fluent_community/rendering_feed_model"
    ]
  },
  "fluent_community/feed_links_api_response": {
    "summary": "Filters the response of the feed custom-links endpoint.",
    "details": "Both branches use the same payload key. Site admins who send a `scope` other than `view` get the raw stored list for the settings screen. That list includes disabled entries and entries with privacy limits. Everyone else, and any request with `scope=view`, gets only the links the current viewer may see. Read `scope` from the second argument if the difference matters.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload with a `links` array."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters, including `scope`."
      }
    ],
    "returns": "The response payload array."
  },
  "fluent_community/feed_mentioned": {
    "summary": "Fires when a new post has @-mentions, with the mentioned user models.",
    "details": "`FeedsController::store()` and `FeedsHelper::createFeed()` fire it. In both, it fires right after the post row is saved and before media is attached, so `$feed->media` is not filled yet. It fires for any resulting status, including posts held as `pending` or `scheduled`. Editing a post to add a mention does not fire it. For the notification-side event, use `fluent_community/feed_mentioned_user_ids`. That one passes IDs, not models, and runs only when `fluent_community/feed/created` fires.",
    "params": [
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post that was just saved."
      },
      {
        "name": "users",
        "type": "array",
        "desc": "The mentioned `User` models found in the message body."
      }
    ],
    "related": [
      "fluent_community/feed_mentioned_user_ids",
      "fluent_community/feed/created"
    ]
  },
  "fluent_community/feed_mentioned_user_ids": {
    "summary": "Fires while mention notifications are built for a post that went live.",
    "details": "It runs from a `fluent_community/feed/created` listener. So unlike `fluent_community/feed_mentioned`, it only sees posts that fire that hook. It runs before the mention notification row is created. The IDs come from the post's `meta.mentioned_user_ids`. So they are the IDs recorded when the post was saved, not a new parse of the body.",
    "params": [
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post that went live."
      },
      {
        "name": "mentionedUserIds",
        "type": "array",
        "desc": "WordPress user IDs read from `meta.mentioned_user_ids`."
      }
    ],
    "related": [
      "fluent_community/feed_mentioned"
    ]
  },
  "fluent_community/feed_oembed_api_response": {
    "summary": "Filters the link-preview response returned for a pasted URL.",
    "details": "The controller applies it only when `RemoteUrlParser` found metadata. A failed or invalid URL returns an error response and never reaches this filter. The `oembed` value is the parser output: `title`, `image`, `description`, `icon`, `type` and `url`. The composer shows it as the preview. On save, the server parses the URL again to build `meta.media_preview`, so this filter does not change the stored preview. To act before the remote request is made, use `fluent_community/preview_metadata_pre_fetch`.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload with an `oembed` metadata array."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters, including `url`."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/preview_metadata_pre_fetch"
    ]
  },
  "fluent_community/feed_ticker": {
    "summary": "Filters the polling payload that the portal uses to refresh feeds and the notification badge.",
    "details": "The SPA polls this endpoint every 45 to 75 seconds in each open session. So callbacks run very often and must be fast. The payload holds `timestamp` and `has_changes`. It holds a `feeds` array of up to 20 change records, each with a fully transformed `feed_data`. It holds a `notifications` block and an unused `spaces` placeholder. It also holds `execution_time`. The `notifications` block holds `unread_count`, `new_items` (the unread notifications since the last check) and `new_count` (their number). A logged-out request returns early and does not reach the filter.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "Ticker payload: `timestamp`, `has_changes`, `feeds`, `notifications`, `spaces`, `execution_time`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/track_activity"
    ]
  },
  "fluent_community/feed_view_json_ld": {
    "summary": "Collects the JSON-LD structured data printed in the head of a single post page.",
    "details": "The value starts as an empty array. It is used only when the server renders a post page, so it has no effect when the SPA moves between posts. Core adds nothing to it; Pro's SEO module is the only contributor. If nothing is added, no JSON-LD block is printed. The third argument is the page meta built so far. It already holds the title, description, canonical URL and featured image.",
    "params": [
      {
        "name": "jsonLd",
        "type": "array",
        "desc": "The structured-data graph. Empty by default."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post being rendered."
      },
      {
        "name": "data",
        "type": "array",
        "desc": "The head meta built so far: `title`, `og_title`, `description`, `canonical_url`, `featured_image`."
      }
    ],
    "returns": "The structured-data array. An empty array prints no JSON-LD block."
  },
  "fluent_community/feeds_api_response": {
    "summary": "Filters the main feed listing response.",
    "details": "It covers the global feed, space feeds and profile feeds, because they use the same endpoint. The payload holds a `feeds` block with the paging keys and `execution_time`. It holds a `sticky` post, which is set only on page one of a space feed. A logged-in viewer also gets `last_fetched_timestamp` on page one when there is no search and no user filter. The `total` value is an estimate from the current page, not a real count.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload: `feeds`, `sticky`, `execution_time`, and sometimes `last_fetched_timestamp`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/feeds_query",
      "fluent_community/feed_api_response"
    ]
  },
  "fluent_community/use_content_blocks": {
    "summary": "Decides whether FluentCommunity registers its content blocks and the `[fluent_community]` shortcode.",
    "details": "Return `false` to leave out all five blocks (Community Posts, Community Spaces, Course Catalog, Course Outline and Course Card) and the shortcode. The filter runs once, when the plugin loads its modules on `plugins_loaded`. So add the callback in a plugin or a must-use plugin. A theme's `functions.php` loads too late. Pages that already contain the blocks then show nothing for them. The course blocks also need the course module to be on, whatever this filter returns.",
    "returns": "`true` (default) to register the blocks and the shortcode, `false` to skip them."
  },
  "fluent_community/content_blocks/course_ratings": {
    "summary": "Supplies the ratings that the Course Catalog and Course Card blocks show on each course.",
    "details": "Each block that shows ratings applies the filter once per render, with all the courses it is about to show. Return an array keyed by course id, where each value holds `average` (0 to 5) and `count` (number of reviews). Core drops entries with a count of 0 and clamps the average to 0–5. The blocks then print a star, the average and the count, with a full sentence for screen readers. With no callback the ratings do not show, and the block settings hide the Rating option. Pro answers this filter from its stored course review summaries, so a second handler only matters for another review source.",
    "params": [
      {
        "name": "ratings",
        "type": "array",
        "desc": "Empty. Fill it with `[ course id => [ 'average' => float, 'count' => int ] ]`."
      },
      {
        "name": "courses",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course[]",
        "desc": "The published courses the block renders, already limited to what the visitor may see."
      }
    ],
    "returns": "The ratings array. Courses missing from it show no rating."
  },
  "fluent_community/content_blocks/dark_mode_selectors": {
    "summary": "Lists the CSS selectors that mean \"the theme is in dark mode\" for content blocks set to follow the theme.",
    "details": "A block's Dark mode setting defaults to Theme. It switches to the community's dark colors when one of these selectors matches the page's `html` element or any ancestor of the block. The defaults are `.dark`, `[data-theme=\"dark\"]`, `[data-color-scheme=\"dark\"]`, `[data-color-mode=\"dark\"]`, `.wp-dark-mode-active`, `.dark-mode` and `.is-dark-theme`. Add the selector your theme uses when it is not on the list. Each selector is used as written in front of the block, so pass one simple selector per entry. Entries that contain `{`, `}` or `;` are dropped. The CSS prints once, with the block stylesheet, only on pages that show a block.",
    "params": [
      {
        "name": "selectors",
        "type": "string[]",
        "desc": "Selectors for the theme's dark mode."
      }
    ],
    "returns": "The selector list."
  },
  "fluent_community/feeds_query": {
    "summary": "Passes the main feed list query by reference, so callbacks can narrow it before paging.",
    "details": "Core fires it with `do_action_ref_array()`. Declare the first parameter as `&$query` and change it in place; returning a builder does nothing. It runs after search, topic, status, space, author and access scoping. It runs right before `limit()` and `offset()`. So it is the right place to add joins or more `where` clauses, but not to change the page size. `$queryArgs` holds the resolved context with empty values removed. It always holds `is_main_query`, which is true when no space, user or search is set. The global search (`PostSearchProvider`) also fires it. There, `$queryArgs['is_global_search']` is true, and the request array holds only `search`, `order_by_type` and `space`. Pro uses this hook for block lists and the \"Following\" sort. The Community Posts block fires it too, but only when it renders for the logged-in member (its default). There the request array is empty and `$queryArgs` holds only `is_main_query => true`. A block set to show what logged-out visitors see does not fire it, because that render must look the same for everyone.",
    "params": [
      {
        "name": "query",
        "type": "\\FluentCommunity\\Framework\\Database\\Orm\\Builder",
        "desc": "The Feed query, passed by reference."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      },
      {
        "name": "queryArgs",
        "type": "array",
        "desc": "Resolved context: `per_page`, `page`, optional `space_slug`, `user_id`, `search`, `selected_topic`, and `is_main_query`."
      }
    ],
    "related": [
      "fluent_community/feeds_api_response"
    ]
  },
  "fluent_community/fluent_player/fallback_timings": {
    "summary": "Filters the timeouts that the portal uses to decide that a FluentPlayer embed has failed.",
    "details": "All five values are milliseconds, and they control the fallback path only. They set how long the portal waits for the player content, its script and its start-up. After that, it gives up and shows a plain link. The plugin adds them to the payload only when FluentPlayer is active. The portal reads them once at page load, so a change applies on the next render. Higher values hide real failures for longer. Lower values can report a false failure on a slow connection.",
    "params": [
      {
        "name": "timings",
        "type": "array",
        "desc": "`content_timeout_ms`, `script_timeout_ms`, `script_grace_ms`, `init_timeout_ms`, `stall_timeout_ms`."
      }
    ],
    "returns": "`array`: the timing map. The portal reads each key by name.",
    "related": [
      "fluent_community/fluentplayer_defaults_settings"
    ]
  },
  "fluent_community/fluent_player/max_audios_per_post": {
    "summary": "Filters how many audio items one post may have.",
    "details": "The default is 10. After the filter, the plugin clamps the value to between 1 and 50. So a callback cannot raise the ceiling above 50, or turn audio off by returning 0. The clamp bounds the sanitisation and database work, as the comment at the call site explains. The final number trims the submitted list on the server. It also reaches the composer as `features.fluent_player.max_audios_per_post`.",
    "params": [
      {
        "name": "maxAudios",
        "type": "int",
        "desc": "Audio items allowed per post. 10 by default."
      }
    ],
    "returns": "`int`: cast to an integer and clamped to between 1 and 50.",
    "related": [
      "fluent_community/support_audio_types"
    ]
  },
  "fluent_community/fluentform__defaults": {
    "summary": "Filters the default settings of a Fluent Forms integration feed for FluentCommunity.",
    "details": "These are the starting values of the feed form that an admin sees when connecting a Fluent Forms form to the community. They describe a new, unsaved feed, not the settings of a saved one. Once configured, mapping keys such as `Email` and `username` hold Fluent Forms shortcodes. The double `_` in the hook name is not a typo.",
    "params": [
      {
        "name": "fields",
        "type": "array",
        "desc": "Feed defaults: `name`, `space_ids`, `Email`, `username`, `enableAutoLogin`, `sendEmailToNewUser`, `conditionals`, `enabled`."
      },
      {
        "name": "formId",
        "type": "int",
        "desc": "The Fluent Forms form being connected."
      }
    ],
    "returns": "`array`: the feed defaults, shown in the integration settings form."
  },
  "fluent_community/fluentplayer_defaults_settings": {
    "summary": "Filters the default player settings for a FluentPlayer embed.",
    "details": "The filter runs last. Before it, the plugin merges its defaults with the stored FluentPlayer settings. On iOS Safari, a compatibility pass then forces `playsinline` and `preload`, and `muted` when autoplay is on. A callback can undo those corrections, which is rarely what you want. The plugin sets `loadStrategy` to `idle` on purpose, because the portal is a single-page app. If you change it, players can stay uninitialised after client-side navigation.",
    "params": [
      {
        "name": "settings",
        "type": "array",
        "desc": "Player settings such as `viewType`, `brandColor`, `aspectRatio`, `playsInline`, `loadStrategy`, and any stored overrides."
      }
    ],
    "returns": "`array`: the settings map passed to the player.",
    "related": [
      "fluent_community/fluent_player/fallback_timings"
    ]
  },
  "fluent_community/followed_user": {
    "summary": "Fires right after one member starts following another.",
    "details": "Two endpoints fire it: `POST /profile/{username}/follow`, and `POST /profile/{userId}/toggle-follow` when the toggle means \"follow\". The handler has already inserted the Follow row with its default level of 1, so a callback can read `$follow->id`. It does not fire when a block is lifted. It never fires for a self-follow. It also never fires when a Follow row already exists for the pair, and a block is such a row (level 0).",
    "params": [
      {
        "name": "follow",
        "type": "\\FluentCommunityPro\\App\\Models\\Follow",
        "desc": "The newly created follow row (`follower_id`, `followed_id`, `level`)."
      },
      {
        "name": "xProfile",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "Profile of the user being followed."
      }
    ],
    "related": [
      "fluent_community/before_unfollowing_user",
      "fluent_community/blocked_user"
    ]
  },
  "fluent_community/general_portal_vars": {
    "summary": "Filters the small configuration object shared by the portal scripts that are not part of the SPA.",
    "details": "Core localises it as `fcom_portal_general` for the `portal_general.js` bundle. That bundle handles the sidebar toggle, group collapsing and the dark-mode switch. The filter runs at two very different call sites. `PortalHandler::getGlobalScriptVars()` builds the full array. `Helper::renderColorSchemePrePaintScript()` passes a one-key array, only to read `color_switch_cookie_name`. So a callback must not assume the other keys exist. Core uses it to adopt the Blocksy and Kadence dark-mode cookies. That is how the portal follows the host theme's mode switch. Pro's PWA module also adds its keys here.",
    "params": [
      {
        "name": "vars",
        "type": "array",
        "desc": "Configuration keys such as `scope`, `theme`, `has_color_scheme`, `default_theme_mode`, `color_switch_cookie_name`. Only `color_switch_cookie_name` is always present."
      }
    ],
    "returns": "`array`: the configuration object.",
    "related": [
      "fluent_community/default_theme_mode",
      "fluent_community/has_color_scheme"
    ]
  },
  "fluent_community/general_settings_api_response": {
    "summary": "Filters the payload of the general settings screen.",
    "details": "Core reads the settings from the database again, not from the cache. `user_roles` lists every WordPress role except `administrator`. Core removes it on purpose: administrators always have access, so you cannot select them as a restricted role. `users_can_register` is the WordPress option, not the plugin's own registration setting.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "`settings`, `user_roles`, `users_can_register`, `user_registration_enable_url`, `site_icon` and `can_manage_site_icon`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/auth/registration_enabled"
    ]
  },
  "fluent_community/generated_upload_file_name": {
    "summary": "Sets the random file name that an upload gets before it is written to disk.",
    "details": "The default is the original name with a prefix: `fluentcom-`, 32 random characters and `-fluentcom-`. The second argument gives you the name without the prefix. The filter runs for every upload that goes through FluentCommunity's `FileSystem` class, both normal uploads and sideloads.",
    "params": [
      {
        "name": "name",
        "type": "string",
        "desc": "The prefixed file name."
      },
      {
        "name": "originalName",
        "type": "string",
        "desc": "The file name as the client sent it."
      },
      {
        "name": "file",
        "type": "array",
        "desc": "The full file data being uploaded."
      }
    ],
    "returns": "`string`. The file name to write. WordPress still passes it through `wp_unique_filename()`, which sanitises it and makes it unique in the folder."
  },
  "fluent_community/get_auth_settings": {
    "summary": "Filters the auth settings that the admin settings screen receives.",
    "details": "It runs only in `AdminController::getAuthSettings()`, on top of `fluent_community/auth/settings`. Before it runs, core puts the live login and signup field definitions into `login.form.fields` and `signup.form.fields`. Use this filter to change what an administrator sees or can edit. Use `fluent_community/auth/settings` to change what the auth screens use.",
    "params": [
      {
        "name": "settings",
        "type": "array",
        "desc": "The auth configuration, with `form.fields` filled for both branches."
      }
    ],
    "returns": "`array`. Core returns it to the admin app under a `settings` key.",
    "related": [
      "fluent_community/auth/settings"
    ]
  },
  "fluent_community/get_course_api_response": {
    "summary": "Filters the response for a course fetched by numeric ID.",
    "details": "It holds the same `processCourse()` payload as the by-slug endpoint, without the instructor block that only the by-slug endpoint builds. Both endpoints refuse an unpublished course to anyone who is not a course admin. In that case the filter is never reached.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The processed course payload."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/course_api_response"
    ]
  },
  "fluent_community/get_course_welcome_banner_settings": {
    "summary": "Filters the course welcome banner settings returned to the admin editor.",
    "details": "This is the admin read path, not the render path. Both the `enrolled` and `not_enrolled` views are always present here, already merged over the defaults. Disabled views are included.",
    "params": [
      {
        "name": "settings",
        "type": "array",
        "desc": "Banner settings keyed by view."
      },
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The settings array.",
    "related": [
      "fluent_community/course_welcome_banner"
    ]
  },
  "fluent_community/get_lockscreen_settings": {
    "summary": "Filters the lock screen settings served for one space.",
    "details": "This is the settings view, reached through the space lock screen endpoint. The lock screen that readers see is built by `LockscreenService::getLockscreenConfig()`, and only for spaces whose privacy is `private`. For a secret space the viewer is not a member or admin of, the endpoint returns a 404 before the filter runs.",
    "params": [
      {
        "name": "lockscreen",
        "type": "array",
        "desc": "The stored lock screen field definitions."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space whose lock screen was requested."
      }
    ],
    "returns": "The lock screen settings array.",
    "related": [
      "fluent_community/lockscreen_fields"
    ]
  },
  "fluent_community/get_welcome_banner_settings": {
    "summary": "Filters the stored welcome-banner settings returned to the admin settings screen.",
    "details": "This is the shape for the editor. It holds both the `login` and `logout` banners with their raw `description`, enabled or not. The banner that readers see goes through `fluent_community/welcome_banner_for_logged_in` or `..._for_guests` instead. Those remove the raw description and return `null` for a disabled banner.",
    "params": [
      {
        "name": "settings",
        "type": "array",
        "desc": "The banner settings, keyed `login` and `logout`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The settings array.",
    "related": [
      "fluent_community/update_welcome_banner_settings",
      "fluent_community/welcome_banner_api_response"
    ]
  },
  "fluent_community/handle_remove_bulk_media": {
    "summary": "Lets a storage driver take over the deletion of a whole collection of media rows.",
    "details": "The cleanup handler applies it at two points. The queue path deletes local rows (which removes their files) and only deactivates remote ones. The hard-delete path deletes every row. Returning `true` skips both. Your callback then must delete the rows and the files itself, because nothing else runs afterwards. The filter runs only for collections. It never runs for a single media model or for an empty collection.",
    "params": [
      {
        "name": "handled",
        "type": "bool",
        "desc": "Whether you took over the deletion. `false` by default."
      },
      {
        "name": "media",
        "type": "\\FluentCommunity\\Framework\\Database\\Orm\\Collection",
        "desc": "The media rows to remove."
      }
    ],
    "returns": "`bool`. `true` skips the built-in deletion entirely.",
    "related": [
      "fluent_community/delete_remote_media_{this}",
      "fluent_community/comment/media_deleted"
    ]
  },
  "fluent_community/has_color_scheme": {
    "summary": "Filters whether the light and dark colour scheme is active for the current render.",
    "details": "The base value is the `dark_mode` customisation setting. It controls three things: the pre-paint theme script in `<head>`, the dark-mode toggle in the header, and the `has_color_scheme` flag passed to the sidebar and the front-end scripts. Core returns `false` through `__return_false` for the whole auth page, so the login screen never shows a toggle.",
    "params": [
      {
        "name": "hasColorScheme",
        "type": "bool",
        "desc": "Whether the colour scheme is on, from the `dark_mode` customisation setting."
      }
    ],
    "returns": "`bool`: core checks it for truthiness.",
    "related": [
      "fluent_community/default_theme_mode",
      "fluent_community/color_schmea_config"
    ]
  },
  "fluent_community/has_global_post": {
    "summary": "Filters whether members may post outside a space, on their own profile feed.",
    "details": "Core reverses the stored setting before the filter sees it: `disable_global_posts` set to `yes` arrives here as `false`. When the filter returns `false`, the server rejects a new post that has no space. It also rejects the special `__self__post__` space slug. The composer's \"On my profile\" option reads the stored `disable_global_posts` setting, not this filter. So a filter that returns `false` alone leaves the option visible, and the server then rejects the post.",
    "params": [
      {
        "name": "status",
        "type": "bool",
        "desc": "Whether profile posting is allowed. Comes from the `disable_global_posts` setting."
      }
    ],
    "returns": "`bool`: `true` to allow posts with no space."
  },
  "fluent_community/has_inline_image_upload": {
    "summary": "Sets whether members can upload images inline from the editor toolbar.",
    "details": "The flag is a string, not a boolean. It reaches the portal as `features.has_inline_image_upload`, and the Vue app compares it strictly with `'yes'`. Returning `true` therefore turns the feature off, just as `'no'` does. It controls the in-editor upload only. The separate attachment control, limited by `fluent_community/max_media_per_post`, does not change.",
    "params": [
      {
        "name": "hasInlineImageUpload",
        "type": "string",
        "desc": "`yes` to allow inline uploads, anything else to turn them off. `yes` by default."
      }
    ],
    "returns": "`string`. Return the literal string `'yes'` to keep the feature on.",
    "related": [
      "fluent_community/max_media_per_post"
    ]
  },
  "fluent_community/has_post_title": {
    "summary": "Filters whether posts have a title, and whether the title is required.",
    "details": "The name sounds boolean, but the value is a string: `optional`, `required`, or an empty string when titles are off. Core changes the stored value `disabled` to an empty string before the filter runs. So return an empty string, not `disabled`, to turn titles off. Any truthy value turns on title handling in the sanitizer. Only the exact string `required` makes a missing title an error. In both cases, titles are cut to 192 characters.",
    "params": [
      {
        "name": "pref",
        "type": "string",
        "desc": "`optional`, `required`, or an empty string."
      }
    ],
    "returns": "`string`: an empty string turns titles off, `required` makes them required, and any other truthy string acts as optional."
  },
  "fluent_community/has_video_embeder": {
    "summary": "Sets whether the video embed control appears in the post composer.",
    "details": "It reaches the portal as `features.video_embeder` in `portal_vars` and is `true` by default. The Vue app only tests it for truthiness. Return the boolean `false` to hide the control. The string `'no'` is truthy, so it leaves the control visible. The control also needs the composer's own `videoApp` config, so it only appears in the create-post composer. Hiding it does not block video embeds sent through the API.",
    "params": [
      {
        "name": "hasVideoEmbeder",
        "type": "bool",
        "desc": "Whether the embed control is offered. `true` by default."
      }
    ],
    "returns": "`bool`. Return a falsy value, preferably `false`, to hide the control.",
    "related": [
      "fluent_community/portal_vars",
      "fluent_community/has_inline_image_upload"
    ]
  },
  "fluent_community/header_vars": {
    "summary": "Filters the data that the portal header template renders with.",
    "details": "Core applies it in `PortalHandler::getPortalHeader()`, just before the `portal.header` view runs. Use it to swap the logo, its link target or the main menu without editing the template. An empty `menuItems` removes the whole centre `<nav>`; core does this on admin routes. `auth` is the viewer's `XProfile` or `null`. Core loads the profile only when the viewer passes the portal access check.",
    "params": [
      {
        "name": "vars",
        "type": "array",
        "desc": "Header data: `portal_url`, `logo`, `white_logo`, `logo_permalink`, `site_title`, `profile_url`, `auth`, `auth_url`, `menuItems`, `context`."
      }
    ],
    "returns": "`array`: the header data. The template reads `logo`, `site_title` and `menuItems` directly, so keep them defined.",
    "related": [
      "fluent_community/main_menu_items",
      "fluent_community/after_header_menu"
    ]
  },
  "fluent_community/headless/before_js_loaded": {
    "summary": "Prints on the auth page after the inline JavaScript variables and before the module script tags.",
    "details": "The auth page has no JavaScript variables of its own, so the `<script>` block before this hook is empty. This is the last hook before the deferred module scripts. Nothing in core or Pro listens.",
    "params": [
      {
        "name": "scope",
        "type": "string",
        "desc": "The page scope. It is `user_registration` at the only live call site."
      }
    ],
    "related": [
      "fluent_community/headless/footer"
    ]
  },
  "fluent_community/headless/content": {
    "summary": "Renders the body of the auth page, inside the `.fluent_com` wrapper.",
    "details": "One callback, registered by `AuthModdule::viewAuthPage()`, draws the whole login, signup, password-reset and invitation-acceptance UI. It branches on the requested form. The auth page always uses the `signup` layout, so the wrapper sits in the main column beside the branding panel. The banner `position` setting decides which side the panel is on. A callback you add at the default priority prints below the form; it does not replace it. To replace the form, return a non-empty string from `fluent_community/auth/pre_content` and print your own markup.",
    "params": [
      {
        "name": "scope",
        "type": "string",
        "desc": "The page scope. It is `user_registration` at the only live call site."
      }
    ],
    "related": [
      "fluent_community/auth/pre_content",
      "fluent_community/headless/footer"
    ]
  },
  "fluent_community/headless/footer": {
    "summary": "Prints as the last thing before `</body>` on the auth page, after `wp_footer()`.",
    "details": "The auth page sets `load_wp`, so `wp_footer()` has already run when this fires. Anything enqueued the normal way is on the page by now. Nothing in core or Pro listens.",
    "params": [
      {
        "name": "scope",
        "type": "string",
        "desc": "The page scope. It is `user_registration` at the only live call site."
      }
    ],
    "related": [
      "fluent_community/headless/head"
    ]
  },
  "fluent_community/headless/head": {
    "summary": "Prints as the last thing inside `<head>` of the auth page template, after the stylesheet links.",
    "details": "The scope note on `fluent_community/headless/head_early` applies here too: this is the auth page, not the portal. Use this hook for overrides that must win over the plugin stylesheets. Use `head_early` for anything those stylesheets should be able to override. `wp_head()` has already run on this template because the auth page sets `load_wp`. Pro's PWA module prints its head tags here.",
    "params": [
      {
        "name": "scope",
        "type": "string",
        "desc": "The page scope. It is `user_registration` at the only live call site."
      }
    ],
    "related": [
      "fluent_community/headless/head_early",
      "fluent_community/headless/content"
    ]
  },
  "fluent_community/headless/head_early": {
    "summary": "Prints inside `<head>` of `headless_page.php`, before the stylesheets are linked.",
    "details": "This template is not the portal. Despite the name, only one place renders `app/Views/headless_page.php`: `AuthModdule::viewAuthPage()`. So every `fluent_community/headless/*` hook fires only on the FluentCommunity login, signup, reset-password and accept-invitation screens. `$scope` is always `user_registration`. Core uses this hook for the robots `noindex` tag, the canonical link and the auth banner colour variables. The portal's own head hook is `fluent_community/portal_head`.",
    "params": [
      {
        "name": "scope",
        "type": "string",
        "desc": "The page scope. It is `user_registration` at the only live call site."
      }
    ],
    "related": [
      "fluent_community/headless/head",
      "fluent_community/portal_head"
    ]
  },
  "fluent_community/image_size_names_choose": {
    "summary": "Filters the image sizes offered in the lesson editor's image block.",
    "details": "It is FluentCommunity's own version of the WordPress `image_size_names_choose` filter, and it is separate from it. Sizes you add to the WordPress filter do not appear here. Core turns the map into the `imageSizes` list that the block editor expects. So keys must be registered image size slugs. A slug with no registered size gives an option that loads the full-size image.",
    "params": [
      {
        "name": "sizeNames",
        "type": "array",
        "desc": "Image size slug mapped to display label: `thumbnail`, `medium`, `large`, `full`."
      }
    ],
    "returns": "`array`: an associative map of size slug to label.",
    "related": [
      "fluent_community/block_editor_settings"
    ]
  },
  "fluent_community/install_fluent_notify_plugin": {
    "summary": "Fires when an administrator asks to install the FluentNotify plugin from inside the community.",
    "details": "FluentNotify is not hosted on wordpress.org, so core has no installer for it. Pro listens and installs the plugin directly, inside the request. Unlike the messaging, player and event hooks, no Pro check runs before it. The endpoint checks `has_action()` first and returns an error when nothing listens. So a free site gets an \"install it manually\" message instead of a false success. The push notification settings read the same `has_action()` result to decide whether to show an install button. The action has no arguments.",
    "related": [
      "fluent_community/install_messaging_plugin",
      "fluent_community/install_fluent_player_plugin"
    ]
  },
  "fluent_community/install_fluent_player_plugin": {
    "summary": "Fires when an administrator asks to install the FluentPlayer plugin from the add-ons screen.",
    "details": "The endpoint checks for Pro before it fires the action. A site without Pro gets an error that tells it to upgrade. Pro listens and installs the plugin inside the request, from its wordpress.org download. If nothing listens, the endpoint returns an error instead of reporting success. The action has no arguments.",
    "related": [
      "fluent_community/install_messaging_plugin",
      "fluent_community/install_fluent_notify_plugin",
      "fluent_community/fluentplayer_defaults_settings"
    ]
  },
  "fluent_community/install_messaging_plugin": {
    "summary": "Fires when an administrator asks to install the Fluent Messages plugin from the add-ons screen.",
    "details": "Fluent Messages is not hosted on wordpress.org, so core has no installer for it. Pro listens and installs the plugin directly from the vendor's download server. The endpoint checks for Pro before it fires the action. It also returns an error when nothing listens, so it never reports success without an install. The action carries no arguments and returns no result. It runs synchronously inside the request. If a listener throws an exception, the endpoint returns its message as the error.",
    "related": [
      "fluent_community/install_fluent_player_plugin",
      "fluent_community/install_fluent_notify_plugin"
    ]
  },
  "fluent_community/invitation_created": {
    "summary": "Fires after an email invitation to a space or course is stored.",
    "details": "`InvitationService::invite()` fires it after every duplicate and membership check has passed. It fires before the plugin sends the invitation email. If a callback throws, the invitation stays stored and no email goes out. The invitee's address is in `message` and the token is in `message_rendered`. Link invitations take a different path and fire `fluent_community/invitation_link_created` instead.",
    "params": [
      {
        "name": "invitation",
        "type": "\\FluentCommunity\\Modules\\Auth\\Classes\\Invitation",
        "desc": "The stored invitation. Its `status` is `pending`."
      }
    ],
    "related": [
      "fluent_community/invitation_link_created",
      "fluent_community/create_invitation_link"
    ]
  },
  "fluent_community/invitation_link_created": {
    "summary": "Fires after a shareable invitation link is created for a space.",
    "details": "A link invitation differs from an email invitation. Its `message` is empty and its `status` is `active`, not `pending`. Its `meta` holds the `title`, `limit` and `expire_date` that the moderator chose. No email is sent. The row's `reactions_count` column counts uses of the link. The plugin adds one each time the link adds a new member to the space, by signup, login or accept.",
    "params": [
      {
        "name": "invitation",
        "type": "\\FluentCommunity\\Modules\\Auth\\Classes\\Invitation",
        "desc": "The stored link invitation."
      }
    ],
    "related": [
      "fluent_community/invitation_created",
      "fluent_community/create_invitation_link"
    ]
  },
  "fluent_community/is_allowed_to_complete_lesson": {
    "summary": "Filters whether the current student may change a lesson's completion state.",
    "details": "It covers both directions: the third argument is `completed` or `incomplete`. A callback that only means to block completion must let `incomplete` through, as core's video gate does. Core attaches the video gate at priority 11, and Pro attaches the quiz pass requirement at priority 10. Either can refuse. Pro's quiz callback ignores the state, so it also blocks marking an unpassed quiz incomplete. The filter runs only for a published lesson the student can open; a locked lesson is refused before it. Returning `false` produces a 422 error. The controller adds a `video_watch_required` code and the threshold when the video gate blocks this lesson for the student. Any other refusal gets the generic message.",
    "params": [
      {
        "name": "isAllowed",
        "type": "bool",
        "desc": "Whether the change is allowed. `true` by default."
      },
      {
        "name": "lesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The published lesson being marked."
      },
      {
        "name": "state",
        "type": "string",
        "desc": "`completed` or `incomplete`."
      }
    ],
    "returns": "`bool`: `false` rejects the request with a 422 error.",
    "related": [
      "fluent_community/course/lesson_completed",
      "fluent_community/lesson_video_gate/default_threshold"
    ]
  },
  "fluent_community/is_rtl": {
    "summary": "Filters whether FluentCommunity renders in right-to-left mode.",
    "details": "The default is WordPress `is_rtl()`. The value decides which build of every stylesheet loads. The RTL builds are separate files; nothing flips at runtime. On the standalone portal page, it also adds a `direction: rtl` rule. Core reads it while it resolves assets, so filter it early. Changing it after the head has rendered has no effect.",
    "params": [
      {
        "name": "isRtl",
        "type": "bool",
        "desc": "Whether to use the RTL assets. WordPress `is_rtl()` by default."
      }
    ],
    "returns": "`bool`: core checks it for truthiness."
  },
  "fluent_community/is_supported_theme": {
    "summary": "Filters whether the active theme lays out its own content well enough inside the community frame.",
    "details": "Only the boolean matters. `true` puts the `fcom_supported_wp_content` class on the content column. `false` uses `fcom_wp_content fcom_fallback_wp_content`, which adds the plugin's own padding and width rules. It defaults to `false` for every theme. That includes the themes that `fluent_community/theme_content` has a dedicated renderer for. So you must opt in to declare your theme supported. It fires in both frame templates.",
    "params": [
      {
        "name": "isSupported",
        "type": "bool",
        "desc": "Whether the theme handles the frame content area itself. `false` by default."
      },
      {
        "name": "themeName",
        "type": "string",
        "desc": "The active theme's directory slug, from `get_option('template')`."
      }
    ],
    "returns": "`bool`: core checks it for truthiness; only the class name changes.",
    "related": [
      "fluent_community/theme_content",
      "fluent_community/template_slug"
    ]
  },
  "fluent_community/last_activity_date_for_unread_feeds": {
    "summary": "Filters the fallback cut-off date used to count unread posts per space in the sidebar.",
    "details": "Unread counts normally start from the member's last visit to each space, stored on the membership row. This date applies only to spaces the member has not opened since that tracking began. The default is the viewer's `last_activity` minus five minutes, as a `Y-m-d H:i:s` string. The query compares it directly with `fcom_posts.created_at`. A `DateTime` or a timestamp does not work, because the value goes straight into the query. Members with no recorded activity never reach the filter. Posts older than `fluent_community/unread_badge_max_days` (14 days by default) never count. Counts above 10 show as `10+`.",
    "params": [
      {
        "name": "lastActivityDate",
        "type": "string",
        "desc": "Datetime string; `last_activity` minus 300 seconds by default."
      },
      {
        "name": "xprofile",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The viewing member."
      }
    ],
    "returns": "`string`: a `Y-m-d H:i:s` datetime."
  },
  "fluent_community/leaderboard_api_response": {
    "summary": "Filters the `GET /leaderboard` response.",
    "details": "The payload holds a `leaderboard` list of exactly three boards. Each board has a `key` (`7_days`, `30_days` or `all_time`), a `title` and up to ten `items`. The controller has already dropped entries whose XProfile is missing or not active. The all-time pass may also have saved a corrected `total_points` before this filter runs. The boards come from a cache that lasts five minutes. Saving the leaderboard levels clears it.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "The response payload, with a `leaderboard` key."
      },
      {
        "name": "xProfiles",
        "type": "\\FluentCommunity\\Framework\\Database\\Orm\\Collection",
        "desc": "The active XProfiles that appear on any board, keyed by `user_id`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "All request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/user_level_upgraded"
    ]
  },
  "fluent_community/lesson/additional_media_updated": {
    "summary": "Fires at the end of a full lesson save so integrations can store media that is not a lesson column.",
    "details": "It fires on every save through the lesson update endpoint, even when nothing changed and `fluent_community/lesson/updated` stayed silent. The lesson PATCH endpoint does not fire it. The first argument is the whole request payload, not sanitized. That is on purpose: attached documents and other add-on media travel outside the lesson attributes. Sanitize anything you read from it. `$updateData` is what was filled onto the model.",
    "params": [
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload, not sanitized."
      },
      {
        "name": "lesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The saved lesson."
      },
      {
        "name": "updateData",
        "type": "array",
        "desc": "The attributes filled onto the lesson after `fluent_community/lesson/update_data`: `title`, `status`, `meta`, and `message` when sent."
      }
    ],
    "related": [
      "fluent_community/lesson/updated"
    ]
  },
  "fluent_community/lesson/before_deleted": {
    "summary": "Fires just before a lesson row is deleted, while its relations can still be queried.",
    "details": "It fires from three places: deleting one lesson, deleting a section (once per lesson in it), and deleting a whole course (once per lesson in every section). When a section is deleted, the section row is already gone when this fires. Core uses it to remove the lesson's comments, reactions, completion rows, media and video-watched records. Pro's lesson email also cancels its pending job here. A course delete runs all of this for every lesson.",
    "params": [
      {
        "name": "lesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The lesson about to be deleted."
      }
    ],
    "related": [
      "fluent_community/section/before_deleted"
    ]
  },
  "fluent_community/lesson/create_data": {
    "summary": "Filters the attributes a new lesson is created with.",
    "details": "The default payload is small: title, section, course, a `draft` status, and a priority one above the current highest in the section. The second argument is the request object, not an array. Pro's quiz module reads it to detect a quiz lesson (`type` is `quiz`) and adds `content_type`. Anything you add must be fillable on `CourseLesson`, or `create()` drops it.",
    "params": [
      {
        "name": "lessonData",
        "type": "array",
        "desc": "`title`, `parent_id`, `space_id`, `status` and `priority`."
      },
      {
        "name": "request",
        "type": "\\FluentCommunity\\Framework\\Http\\Request\\Request",
        "desc": "The request object itself, not an array."
      }
    ],
    "returns": "`array`: the attributes passed to `CourseLesson::create()`.",
    "related": [
      "fluent_community/lesson/update_data"
    ]
  },
  "fluent_community/lesson/duplicated": {
    "summary": "Fires after a lesson is copied within its section.",
    "details": "The copy is a full `replicate()` with a fresh slug and a unique (Copy) title. Its priority places it right after the original. Sibling priorities are already renumbered, and attached documents are already copied. `fluent_community/lesson/created` fires just before this hook. Mind the argument order: the new lesson comes first.",
    "params": [
      {
        "name": "newLesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The copy, reloaded from the database."
      },
      {
        "name": "lesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The lesson it was copied from."
      }
    ],
    "related": [
      "fluent_community/lesson/create_data"
    ]
  },
  "fluent_community/lesson/get_public_meta": {
    "summary": "Filters the lesson meta that a student viewing the lesson receives.",
    "details": "It is the read-side counterpart of `fluent_community/lesson/sanitize_meta`. Core has already turned document entries into download URLs. When the viewer may not see the lesson, core has also emptied the document lists, the document IDs and the quiz questions, and removed the media block. A callback must not put privileged data back without checking. Three callbacks ship. The video gate adds the watch state. Pro's quiz module hides answer data. Pro's lesson email removes the email template keys. The filter does not receive the `canView` flag, only the redacted array.",
    "params": [
      {
        "name": "meta",
        "type": "array",
        "desc": "The lesson meta, redacted for the viewer."
      },
      {
        "name": "lesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The lesson being shown."
      }
    ],
    "returns": "`array`: the meta sent to the front end. Do not add anything a locked-out viewer should not see.",
    "related": [
      "fluent_community/lesson/sanitize_meta",
      "fluent_community/course/lesson_access_info"
    ]
  },
  "fluent_community/lesson/sanitize_meta": {
    "summary": "Filters the lesson meta after core has sanitized it and before it is saved.",
    "details": "Core keeps only the keys it knows and drops all others. The known keys are the lesson fields, plus the quiz fields on a quiz lesson. A callback does not receive the raw input, so it cannot recover a dropped key from the request. For add-on meta keys, use `fluent_community/lesson/patch_meta`. Core has also normalized the values. Yes/no fields become `yes` or `no`, the media block is emptied unless `enable_media` is `yes`, and numeric fields go through `absint()`. `passing_score` is capped at 100, and a non-zero `video_completion_threshold` is clamped to 1 to 100. Pro's quiz module sanitizes its question data here. Nothing downstream sanitizes what you return again.",
    "params": [
      {
        "name": "meta",
        "type": "array",
        "desc": "The sanitized lesson meta."
      },
      {
        "name": "lesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The lesson being saved."
      }
    ],
    "returns": "`array`: the caller merges it over the lesson's existing meta.",
    "related": [
      "fluent_community/lesson/get_public_meta",
      "fluent_community/lesson/update_data"
    ]
  },
  "fluent_community/lesson/update_data": {
    "summary": "Filters the attributes about to be written when a lesson is saved.",
    "details": "Two endpoints apply it. On the full lesson update, the array has already been through `array_filter()`, so empty values are gone. The one exception is `message`, which is added afterwards so that clearing a lesson body still saves. There, `meta` has already passed through `fluent_community/lesson/sanitize_meta` and been merged over the existing meta. On the lesson PATCH endpoint, the filter runs only when the request sends `message`. The array then holds the patched fields that were sent (`title`, `slug`, `status`, `scheduled_at`), `message`, and an emptied `message_rendered`. In both paths, what you return feeds the dirty check, and so decides whether `fluent_community/lesson/updated` fires.",
    "params": [
      {
        "name": "updateData",
        "type": "array",
        "desc": "On the full update: `title`, `status`, `meta`, and `message` when the request sent one. On PATCH: the sent fields plus `message`."
      },
      {
        "name": "lesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The lesson before the new values are filled."
      }
    ],
    "returns": "`array`: the attributes filled onto the model.",
    "related": [
      "fluent_community/lesson/sanitize_meta",
      "fluent_community/lesson/updated"
    ]
  },
  "fluent_community/lesson/updated": {
    "summary": "Fires after a lesson is saved, patched or moved with at least one changed column.",
    "details": "A dirty check guards it, so a save that changes nothing is silent. It fires from three endpoints: the full lesson update, the lesson PATCH, and moving a lesson to another section. After the full update, `fluent_community/lesson/additional_media_updated` fires every time, even when nothing changed. The third argument is `true` only when this save moved the lesson to `published` from another status. A move always passes `false`.",
    "params": [
      {
        "name": "lesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The lesson after saving."
      },
      {
        "name": "dirtyFields",
        "type": "array",
        "desc": "Changed attributes keyed by column, from `getDirty()`."
      },
      {
        "name": "isNewlyPublished",
        "type": "bool",
        "desc": "Whether this save published a lesson that was not published before."
      }
    ],
    "related": [
      "fluent_community/lesson/update_data",
      "fluent_community/lesson/additional_media_updated"
    ]
  },
  "fluent_community/lesson/video_watched": {
    "summary": "Fires the first time a student watches enough of a gated lesson video to allow completion.",
    "details": "A watched record backs it, so it fires once per student per lesson. Watching again does not fire it, and neither does reactivating an existing record. Watching the video does not complete the lesson. Completion is a separate request, which this hook only allows.",
    "params": [
      {
        "name": "lesson",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The gated lesson."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the student."
      }
    ],
    "related": [
      "fluent_community/is_allowed_to_complete_lesson",
      "fluent_community/lesson_video_gate/default_threshold"
    ]
  },
  "fluent_community/lesson_video_gate/auto_complete_delay": {
    "summary": "Filters how many seconds pass after a video ends before the lesson completes itself.",
    "details": "It defaults to 3. It matters only on lessons that enable the media block with a FluentPlayer video and turn on `auto_complete_on_video_end`, and only while FluentPlayer is active. The value is cast with `(int)`. A negative value falls back to 3, and `0` is kept, which completes the lesson at once. The browser-side tracker reads the value, so a change takes effect on the next page load.",
    "params": [
      {
        "name": "delay",
        "type": "int",
        "desc": "Delay in seconds. 3 by default."
      }
    ],
    "returns": "`int`: cast to an integer. Negative values fall back to 3.",
    "related": [
      "fluent_community/lesson_video_gate/default_threshold"
    ]
  },
  "fluent_community/lesson_video_gate/default_threshold": {
    "summary": "Filters the percentage of a video a student must watch when the lesson sets no threshold of its own.",
    "details": "It defaults to 80. The value is cast with `(int)` and then clamped: zero or less falls back to 80, and more than 100 becomes 100. A lesson's own `video_completion_threshold` always wins over this value. The server-side gate uses the result. So does the front-end tracker, which reads it from the injected `fcomLessonVideoGate` variables.",
    "params": [
      {
        "name": "threshold",
        "type": "int",
        "desc": "Required watch percentage. 80 by default."
      }
    ],
    "returns": "`int`: cast and clamped to 1 to 100. Zero or negative values fall back to 80.",
    "related": [
      "fluent_community/lesson_video_gate/auto_complete_delay",
      "fluent_community/is_allowed_to_complete_lesson"
    ]
  },
  "fluent_community/lockscreen_fields": {
    "summary": "Filters the field definitions that make up a space's lock screen.",
    "details": "Each entry has a `name`, a `type` such as `block` or `image`, and the display keys for that type. Core's own callback runs at priority 10 and removes fields whose plugin is not active, matched on `name`. It removes `paywall` without FluentCart, and `welcome_banner` and `course_reviews` without Pro. Add your fields at a later priority if they must survive. In view-only mode, core has already rendered `block` content with `do_blocks()` (shortcodes stripped, not through `the_content`) and run the smart code parser on it.",
    "params": [
      {
        "name": "fields",
        "type": "array",
        "desc": "The lock screen field definitions."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\BaseSpace",
        "desc": "The space that the lock screen belongs to."
      }
    ],
    "returns": "`array`. A list of field definitions. Return a re-indexed list; the core callback uses `array_values()`.",
    "related": [
      "fluent_community/lockscreen_formatted_field",
      "fluent_community/get_lockscreen_settings"
    ]
  },
  "fluent_community/lockscreen_formatted_field": {
    "summary": "Filters one lock screen field after core has cleaned it for storage.",
    "details": "It runs once per submitted field on save. The core sanitiser keeps a fixed set of keys only: `type`, `name`, `label`, `new_tab`, the heading, description and button text, and the colour fields. It also keeps `button_link` as a URL, `hidden`, `content` for block fields and `background_image`. Any custom key you added on the read side is gone before this filter, so add it back here. The second argument is the raw submitted field, where you will find it.",
    "params": [
      {
        "name": "formattedField",
        "type": "array",
        "desc": "The cleaned field, ready to store."
      },
      {
        "name": "value",
        "type": "array",
        "desc": "The raw submitted field, including keys the sanitiser dropped."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\BaseSpace",
        "desc": "The space being saved."
      }
    ],
    "returns": "The field array to store.",
    "related": [
      "fluent_community/lockscreen_fields"
    ]
  },
  "fluent_community/main_menu_items": {
    "summary": "Filters the main navigation items above the space list in the portal sidebar.",
    "details": "Two call sites apply it, and both start from the stored `mainMenuItems` group: the sidebar data builder and the server-side header renderer. Items are keyed by slug, such as `all_feeds` and `spaces`. The core Course module uses this filter to remove its own entry when the course feature is off. The mobile bottom bar reads `all_feeds` and `spaces` from the menu group without this filter. Removing an item here therefore does not remove it on mobile; use `fluent_community/mobile_menu` for that.",
    "params": [
      {
        "name": "items",
        "type": "array",
        "desc": "Menu items keyed by slug, each with `title`, `shape_svg` and route data."
      },
      {
        "name": "scope",
        "type": "string",
        "desc": "Where the menu is built; `sidebar` from the sidebar builder."
      }
    ],
    "returns": "`array`. The item map, keyed by slug.",
    "related": [
      "fluent_community/mobile_menu",
      "fluent_community/menu_groups",
      "fluent_community/sidebar_menu_groups_config"
    ]
  },
  "fluent_community/managed/after_remove": {
    "summary": "Fires after a user's community manager roles are deleted. Deprecated since 2.8.1.",
    "details": "Pro fires it with `do_action_deprecated()`, so a callback triggers a deprecation notice. Use `fluent_community/manager/after_remove` instead. That action fires on the line before, with the same argument. Both run after the role row is deleted. This is the pair of `manager/before_remove`.",
    "params": [
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The demoted user."
      }
    ],
    "related": [
      "fluent_community/manager/before_remove"
    ]
  },
  "fluent_community/manager/added": {
    "summary": "Fires when a user gets community manager roles for the first time.",
    "details": "It fires only on the first assignment. Updating an existing manager fires `fluent_community/manager/updated` instead. The roles array is already normalised. If it contains `admin`, the list becomes `[\"admin\"]`. If it contains `course_admin`, the handler drops `course_creator`.",
    "params": [
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The user, with `community_role` freshly loaded."
      },
      {
        "name": "roles",
        "type": "array",
        "desc": "Normalised list of role slugs."
      }
    ],
    "related": [
      "fluent_community/manager/updated",
      "fluent_community/manager/before_remove"
    ]
  },
  "fluent_community/manager/before_remove": {
    "summary": "Fires just before a user's community manager roles are deleted.",
    "details": "The `community_role` relation is still readable here. This is the only place to see which roles the handler is removing. The paired after-action, `fluent_community/manager/after_remove`, runs once the row is gone. Pro also fires the deprecated name `fluent_community/managed/after_remove` right after it.",
    "params": [
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The manager being demoted, with `community_role` still loaded."
      }
    ],
    "related": [
      "fluent_community/managed/after_remove"
    ]
  },
  "fluent_community/manager/updated": {
    "summary": "Fires when an existing community manager's roles change.",
    "details": "A value comparison guards it, so saving the same set of roles again fires nothing. The roles are already normalised in the same way as on add.",
    "params": [
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The manager being updated."
      },
      {
        "name": "roles",
        "type": "array",
        "desc": "The new normalised list of role slugs."
      }
    ],
    "related": [
      "fluent_community/manager/added"
    ]
  },
  "fluent_community/max_comment_char_length": {
    "summary": "Filters the maximum number of characters allowed in a comment or reply.",
    "details": "The default is 10000. Like the post limit, core measures it with `mb_strlen()` on the Markdown source, so it counts characters. A longer comment throws a 422 error before it is stored. It applies to new comments and to edits, because both use the same validation routine.",
    "params": [
      {
        "name": "maxLength",
        "type": "int",
        "desc": "The character limit for a comment body, 10000 by default."
      }
    ],
    "returns": "`int`: the maximum length.",
    "related": [
      "fluent_community/max_post_length"
    ]
  },
  "fluent_community/max_execution_time": {
    "summary": "Filters the number of seconds a batched background job may run before it stops and continues later.",
    "details": "The default comes from PHP's `max_execution_time`. An unlimited value (`0`) becomes 60. When `ini_get()` is not available, the value is 30. The plugin then caps it at 58 and subtracts three seconds, so a typical site sees 27 or 55. A negative PHP value skips the filter, and the function returns `PHP_INT_MAX`. Background jobs compare their elapsed time against this budget. The email notification jobs queue a new Action Scheduler task when they run over. Space deletion, member content purge, the migrators and several Pro jobs also read it. If you return more than the real PHP limit, PHP can kill a job in the middle of a batch. The job then loses its resume point.",
    "params": [
      {
        "name": "maxRunTime",
        "type": "int",
        "desc": "Seconds of budget for a batch, already capped and reduced by three."
      }
    ],
    "returns": "`int`: seconds. The plugin does not clamp it again, so you must respect the cap and the headroom yourself.",
    "related": [
      "fluent_community_send_daily_digest"
    ]
  },
  "fluent_community/max_media_per_post": {
    "summary": "Filters how many images one post or comment may show.",
    "details": "There is one call site, `FeedsHelper::getMaxMediaPerPost()`. The default comes from the `max_media_per_post` customizer setting (4). Site admins and community moderators have no limit. For them the filter does not run, and `fluent_community/media_limit_exempt` controls that exemption. The same value goes to the composer in `portal_vars`, and the server uses it to cut extra items with `array_slice()`. Inline images in the text count toward the limit. A value of `0` hides the image upload button in the composer.",
    "params": [
      {
        "name": "maxMedia",
        "type": "int",
        "desc": "Maximum images per post; comes from the `max_media_per_post` customizer setting, default 4."
      }
    ],
    "returns": "`int`: the limit. Core casts it with `(int)` and raises a negative value to 0.",
    "related": [
      "fluent_community/portal_vars"
    ]
  },
  "fluent_community/max_per_page": {
    "summary": "Filters the ceiling on how many items a paginated portal endpoint returns per page.",
    "details": "The default is 100. `Helper::clampPerPage()` applies it in the feeds and activities endpoints, with `min($maxPerPage, max(1, $perPage))`. The result is cast with `(int)`, and any value below 1 falls back to 100. So you cannot remove the limit by returning nothing; return a large number instead. It bounds only these endpoints. Other list endpoints use the framework's own pagination defaults.",
    "params": [
      {
        "name": "maxPerPage",
        "type": "int",
        "desc": "The per-page ceiling. 100 by default."
      }
    ],
    "returns": "`int`: cast to an integer. A value below 1 reverts to 100."
  },
  "fluent_community/max_post_length": {
    "summary": "Filters the maximum number of characters allowed in a post body.",
    "details": "The default is 15000. The server checks it in `FeedsHelper::sanitizeAndValidateData()`. A longer body throws a 422 error and the post is rejected. The check uses `mb_strlen()` on the Markdown source, so it counts characters. Markdown syntax, such as inline image links, counts toward the limit.",
    "params": [
      {
        "name": "maxLength",
        "type": "int",
        "desc": "The character limit for a post body, 15000 by default."
      }
    ],
    "returns": "`int`: the maximum length. There is no matching limit in the client, so this is the only check.",
    "related": [
      "fluent_community/max_comment_char_length"
    ]
  },
  "fluent_community/max_profile_description_length": {
    "summary": "Filters the maximum length of a member's profile bio.",
    "details": "The default is 5000. The controller measures the sanitised Markdown with `mb_strlen()` in UTF-8, so the limit counts characters, not bytes. A bio over the limit returns a validation error; the controller does not truncate it.",
    "params": [
      {
        "name": "maxDescriptionLength",
        "type": "int",
        "desc": "The maximum bio length in characters. 5000 by default."
      }
    ],
    "returns": "`int`: the limit.",
    "related": [
      "fluent_community/max_profile_headline_length"
    ]
  },
  "fluent_community/max_profile_headline_length": {
    "summary": "Filters the maximum length of a member's profile headline.",
    "details": "The default is 60. The controller measures the headline with `mb_strlen()`, so the limit counts characters. A headline over the limit returns a validation error; the controller does not truncate it. The headline is stored in `xprofile.meta`, so no column width limits the value.",
    "params": [
      {
        "name": "maxHeadlineLength",
        "type": "int",
        "desc": "The maximum headline length in characters. 60 by default."
      }
    ],
    "returns": "`int`: the limit.",
    "related": [
      "fluent_community/max_profile_description_length"
    ]
  },
  "fluent_community/maybe_delete_draft_medias": {
    "summary": "Fires every hour to clean up media that was uploaded but never attached to anything.",
    "details": "The `fluent_community_scheduled_hour_jobs` handler fires it. The core callback deletes inactive media rows older than two hours, 30 at a time. It repeats until none are left or the request has used about 45 seconds. A very large backlog therefore drains over several runs. The two-hour grace period lets a member leave a composer open without losing an upload. It takes no arguments.",
    "related": [
      "fluent_community_scheduled_hour_jobs",
      "fluent_community/handle_remove_bulk_media"
    ]
  },
  "fluent_community/media_public_url_{this}": {
    "summary": "Filters the public URL of a media item, named after its storage driver.",
    "details": "The suffix is `$media->driver`, which gives `fluent_community/media_public_url_local` and `fluent_community/media_public_url_s3`. It backs the `public_url` accessor, so it runs every time code reads a media URL. That can be several times per post in a feed list, so keep it free of network calls and queries. Nothing in either plugin hooks it by default. Pro cloud storage uses the signed variant instead.",
    "params": [
      {
        "name": "mediaUrl",
        "type": "string",
        "desc": "The stored URL."
      },
      {
        "name": "media",
        "type": "\\FluentCommunity\\App\\Models\\Media",
        "desc": "The media row."
      }
    ],
    "returns": "`string`. An absolute URL.",
    "related": [
      "fluent_community/media_signed_public_url_{this}"
    ]
  },
  "fluent_community/media_signed_public_url_{this}": {
    "summary": "Filters the time-limited URL of a media item, named after its storage driver.",
    "details": "The suffix is `$media->driver`. Pro cloud storage hooks `fluent_community/media_signed_public_url_s3` to create a pre-signed S3 URL. Code asks for this URL only where it wants a temporary link. The only caller is the Pro document download, which asks for 900 seconds (15 minutes). It also passes a fourth `$args` array, which can set the download's content disposition. The method's default validity is 3600 seconds. With no handler, core returns the stored URL unchanged, and that URL never expires.",
    "params": [
      {
        "name": "mediaUrl",
        "type": "string",
        "desc": "The stored URL."
      },
      {
        "name": "media",
        "type": "\\FluentCommunity\\App\\Models\\Media",
        "desc": "The media row."
      },
      {
        "name": "time",
        "type": "int",
        "desc": "Requested validity in seconds. The method default is 3600; the document download passes 900."
      }
    ],
    "returns": "`string`. An absolute URL.",
    "related": [
      "fluent_community/media_public_url_{this}"
    ]
  },
  "fluent_community/media_upload_data": {
    "summary": "Filters the attributes of a new media row just before core writes it.",
    "details": "It is the last point where you can redirect or reject an upload. The Pro cloud storage module rewrites `driver`, `media_path` and `media_url` here to move the file off the server. Return a `WP_Error` to show its message to the uploader. A falsy return also stops the upload, with a generic error. Four upload paths apply it: feed media, the MCP image upload (`UploadHelper::finishImageUpload()`), FluentPlayer and Pro documents. They share the core keys. Pro documents also pass `object_source` and `acl`.",
    "params": [
      {
        "name": "mediaData",
        "type": "array",
        "desc": "Attributes for the new media row: `media_type`, `driver`, `media_path`, `media_url`, `settings`."
      },
      {
        "name": "file",
        "type": "array",
        "desc": "The processed upload, including `path`, `url`, `type` and a `meta` array with the image size."
      }
    ],
    "returns": "`array`. The attributes to create the media row with. Return a `WP_Error` to reject the upload with a message, or a falsy value to reject it with a generic error.",
    "related": [
      "fluent_community/support_attachment_types",
      "fluent_community/upload_folder_name"
    ]
  },
  "fluent_community/media_upload_max_file_size": {
    "summary": "Sets the number part of the upload size limit.",
    "details": "It pairs with `fluent_community/media_upload_max_file_unit`, which supplies the unit. If you change one without the other, the limit changes scale. The media upload endpoint uses a default of 100 and multiplies the two into kilobytes for the validator. The MCP image upload also uses 100 and turns the pair into bytes. `UploadHelper::processUpload()` passes a default of 10, but nothing calls that method in either plugin. This is only FluentCommunity's own check. The PHP and server upload limits still apply first.",
    "params": [
      {
        "name": "maxFileSize",
        "type": "int",
        "desc": "The size number. 100 at the live call sites."
      }
    ],
    "returns": "`int`. The size, read in the unit from `fluent_community/media_upload_max_file_unit`.",
    "related": [
      "fluent_community/media_upload_max_file_unit"
    ]
  },
  "fluent_community/media_upload_max_file_unit": {
    "summary": "Sets the unit of the upload size limit.",
    "details": "The default is `MB`. Core compares the value with `MB` and `GB` without regard to case. At the media upload endpoint, any other value means kilobytes, because the size goes to the validator without multiplying. The MCP image upload reads `GB` and `KB`, and treats any other value as `MB`. The endpoint also puts the string in the error message that the member sees, so keep it short.",
    "params": [
      {
        "name": "maxFileUnit",
        "type": "string",
        "desc": "`MB` by default."
      }
    ],
    "returns": "`string`. `MB`, `GB`, or another value. The upload endpoint reads another value as kilobytes; the MCP image upload reads it as megabytes.",
    "related": [
      "fluent_community/media_upload_max_file_size"
    ]
  },
  "fluent_community/media_upload_max_width_{context}": {
    "summary": "Sets the maximum width that an uploaded image is resized to, for one upload context.",
    "details": "The suffix is the `context` sent with the upload request. The portal uses values such as `avatar`, `cover_photo` and `feed`. Core skips the filter when the request has no context. The width takes effect only when resizing is on and the image is wider than the value. A width of 0 turns resizing off for that context. Core saves resized images at quality 90.",
    "params": [
      {
        "name": "maxWidth",
        "type": "int",
        "desc": "The width from the request, often empty."
      },
      {
        "name": "file",
        "type": "array",
        "desc": "The uploaded file data."
      }
    ],
    "returns": "`int`. The maximum width in pixels. 0 or a falsy value skips resizing.",
    "related": [
      "fluent_community/media_upload_resize",
      "fluent_community/convert_image_to_webp"
    ]
  },
  "fluent_community/media_upload_resize": {
    "summary": "Sets whether an uploaded image is resized at all.",
    "details": "The two call sites start from different defaults. At the media upload endpoint, the value is the request's raw `resize` parameter, so it is falsy unless the client asked for a resize. In `UploadHelper::finishImageUpload()` it is true unless the `resize` option is the string `yes`. The MCP image upload uses that method, so it resizes by default. A resize also needs a width that is not zero. WebP conversion can happen without a resize.",
    "params": [
      {
        "name": "willResize",
        "type": "mixed",
        "desc": "The request's `resize` value at the upload endpoint, not cast to bool."
      },
      {
        "name": "file",
        "type": "array",
        "desc": "The uploaded file data."
      }
    ],
    "returns": "A truthy value to allow resizing. Core only tests it for truthiness, so a non-empty string works.",
    "related": [
      "fluent_community/media_upload_max_width_{context}",
      "fluent_community/convert_image_to_webp"
    ]
  },
  "fluent_community/members_api_response": {
    "summary": "Filters the response of the members directory listing.",
    "details": "The filter runs only after the members page permission check passes, and only on the non-mention branch. The @-mention autocomplete returns through `fluent_community/mention_members_api_response` instead. Moderators can also filter by status; everyone else sees active profiles only. The paginator comes again as the second argument, and the request data comes third.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The response payload: the `members` paginator and `execution_time`."
      },
      {
        "name": "members",
        "type": "mixed",
        "desc": "The paginated XProfile result. The payload holds it too."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "All request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/members_query_ref",
      "fluent_community/mention_members_api_response"
    ]
  },
  "fluent_community/members_query_ref": {
    "summary": "Passes a member query by reference before it runs.",
    "details": "The plugin fires it with `do_action_ref_array()`. Take `&$query` and change it; any return value is ignored. In the members directory, it runs after sorting, search and status scoping, and right before `paginate()`. Global search fires it too, from `MemberSearchProvider`. There it runs before ordering and the offset and limit. `$requestData` then holds only `search` and `is_global_search` (true). The mention-autocomplete branch of the directory endpoint returns earlier and never reaches this hook. So a change here does not affect who can be @-mentioned.",
    "params": [
      {
        "name": "members",
        "type": "\\FluentCommunity\\Framework\\Database\\Orm\\Builder",
        "desc": "The XProfile query, passed by reference."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters. From global search, only `search` and `is_global_search`."
      }
    ],
    "related": [
      "fluent_community/members_api_response",
      "fluent_community/mention_members_api_response"
    ]
  },
  "fluent_community/mention_members_api_response": {
    "summary": "Filters the @-mention autocomplete results.",
    "details": "This is a separate early-return branch of the members endpoint. A `mention` query parameter starts it. The viewer must be logged in. The results hold at most ten active profiles and never include the viewer. The request can name a space by `space` (slug) or `space_id`. The viewer must belong to that space, and the results come from its active members. Without a space, a viewer who cannot open the members page sees only members who share a space with them. The branch skips the members page permission check and `fluent_community/members_query_ref`. It runs `fluent_community/mention_members_query_ref` instead.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The response payload: a `members.data` list and `execution_time`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "All request parameters, including `mention` and the space."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/members_api_response"
    ]
  },
  "fluent_community/menu_groups": {
    "summary": "Filters the menu group structure that the sidebar is built from.",
    "details": "Core applies it only when it builds the menu in the `view` context. The admin menu settings screen uses the edit context, so it never sees this filter. By this point core has already removed the links that the current user may not see. The array holds four keys: `mainMenuItems`, `profileDropdownItems`, `beforeCommunityMenuItems` and `afterCommunityLinkGroups`. Core caches the result for the rest of the request.",
    "params": [
      {
        "name": "menuGroups",
        "type": "array",
        "desc": "The four menu groups: `mainMenuItems`, `profileDropdownItems`, `beforeCommunityMenuItems`, `afterCommunityLinkGroups`."
      }
    ],
    "returns": "`array`. The group map. Keep all four keys; the sidebar builder reads them all.",
    "related": [
      "fluent_community/main_menu_items",
      "fluent_community/menu_settings_api_response"
    ]
  },
  "fluent_community/menu_groups_for_user": {
    "summary": "Filters the space groups and their spaces as one member's sidebar shows them.",
    "details": "The filter runs after the code applies visibility for the viewer. It removes secret spaces the viewer does not belong to. It marks private spaces the viewer is not in with `show_lock`. It drops groups with no visible spaces, unless the viewer is a space moderator. Community moderators skip the privacy checks for spaces that are not courses. Each group has `id`, `title`, `slug`, `logo` and a `children` list. An entry you add here skips those checks, so apply them yourself.",
    "params": [
      {
        "name": "formattedGroups",
        "type": "array",
        "desc": "The visible space groups. Each has a `children` list of spaces."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The viewing member, or `null` for a guest."
      }
    ],
    "returns": "`array`: the group list.",
    "related": [
      "fluent_community/menu_groups",
      "fluent_community/sidebar_menu_groups_config"
    ]
  },
  "fluent_community/menu_items_api_response": {
    "summary": "Filters the sidebar navigation data that the portal fetches to refresh its menu.",
    "details": "The payload is the plain output of `Utility::getPortalSidebarData('sidebar')`: `primaryItems`, `spaceGroups`, `settingsItems`, `topInlineLinks`, `bottomLinkGroups`, `is_admin`, `has_color_scheme` and `context`. There is no `menu` key around it. `fluent_community/sidebar_menu_groups_config` filters the same structure one step earlier, and the server-rendered sidebar uses that one too. Changes made here affect the REST refresh only.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The sidebar data structure."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The sidebar data array.",
    "related": [
      "fluent_community/sidebar_menu_groups_config",
      "fluent_community/main_menu_items"
    ]
  },
  "fluent_community/menu_settings_api_response": {
    "summary": "Filters the menu configuration that the admin menu settings screen loads.",
    "details": "It is the editing counterpart of `fluent_community/menu_items_api_response`. It returns the stored configuration, including disabled and access-restricted entries, because the screen must be able to turn them back on. Groups under `afterCommunityLinkGroups` are normalised to `title`, `slug` and a re-indexed `items` list. Groups without a title are dropped.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload with a `menuSettings` structure."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/menu_groups"
    ]
  },
  "fluent_community/mobile_menu": {
    "summary": "Filters the items in the portal's mobile bottom navigation bar.",
    "details": "Core builds it apart from the sidebar. It takes only `all_feeds` and `spaces` from the main menu group, and uses bundled SVGs when an item has no custom icon. It then adds a profile link for a member with a community profile, or a login link for a logged-out visitor. Items are a flat ordered list with `route` (or `permalink`), `title` and `icon_svg`. Custom icons have already been through the SVG sanitiser. Sanitise any markup you add yourself.",
    "params": [
      {
        "name": "mobileMenuItems",
        "type": "array",
        "desc": "Ordered items, each with `route` or `permalink`, `title` and `icon_svg`."
      },
      {
        "name": "xprofile",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The viewing member's profile, or `null` for a guest."
      },
      {
        "name": "context",
        "type": "string",
        "desc": "Render context; `headless` by default."
      }
    ],
    "returns": "`array`. The ordered item list.",
    "related": [
      "fluent_community/main_menu_items"
    ]
  },
  "fluent_community/new_feed_everybody_notification/email_sections": {
    "page": "emails",
    "summary": "Adds extra HTML to the announcement email that goes to every member of a space for a post with the everyone tag.",
    "details": "This is a separate call site from the space notification, with the same arguments, because a different routine builds each email. A callback that should apply to both must be attached to both hooks. The markers work the same way. Core also applies it once per recipient in the send loop.",
    "params": [
      {
        "name": "sections",
        "type": "array",
        "desc": "`before_content` and `after_content`, both empty strings by default."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The recipient."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post that the email announces."
      }
    ],
    "returns": "`array`. Core reads only `before_content` and `after_content`.",
    "related": [
      "fluent_community/new_feed_notification/email_sections"
    ]
  },
  "fluent_community/new_feed_notification/email_sections": {
    "page": "emails",
    "summary": "Adds extra HTML to the new post email for space subscribers and mentioned members.",
    "details": "Core puts the two strings in place of the `<!--email_content_before-->` and `<!--email_content_after-->` markers in the finished email. An empty value leaves the marker in place as an HTML comment. Core applies the filter once per recipient in the send loop, with that recipient's user model. You can personalise per member, but the callback can run hundreds of times for a busy space, so keep it cheap. Core does not escape your HTML.",
    "params": [
      {
        "name": "sections",
        "type": "array",
        "desc": "`before_content` and `after_content`, both empty strings by default."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The recipient."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post that the email is about."
      }
    ],
    "returns": "`array`. Core reads only the `before_content` and `after_content` keys, and only when they are not empty.",
    "related": [
      "fluent_community/new_feed_everybody_notification/email_sections",
      "fluent_community/comment_notification/email_sections"
    ]
  },
  "fluent_community/notification/comment/notifed_to_author": {
    "summary": "Fires after the post author gets a notification about a new comment.",
    "details": "It passes one associative array, not separate arguments. All four `notification/comment/*` hooks share this shape. `key` repeats the hook name, so one callback can serve several hooks. It does not fire when the commenter is the author. It also does not fire when the comment @-mentions the author; `fluent_community/notification/comment/notifed_to_mentions` covers them instead. `created` is true for a new notification row. It is false when an existing row was updated and marked unread again. The bundled push notification module listens here.",
    "params": [
      {
        "name": "eventData",
        "type": "array",
        "desc": "Keys: `user_ids`, `notification` (a `Notification` model), `key`, `comment`, `feed`, `created`."
      }
    ],
    "related": [
      "fluent_community/notification/comment/notifed_to_mentions",
      "fluent_community/notification/comment/notifed_to_thread_commetenter"
    ]
  },
  "fluent_community/notification/comment/notifed_to_mentions": {
    "summary": "Fires after the users @-mentioned in a comment get a notification.",
    "details": "It runs for top-level comments and for replies. It always creates a new notification and never updates an old one, so the payload has no `created` key. It runs after the author notification and before the thread and other-participant notifications. The author step skips a mentioned author, and the other lists remove mentioned users. So a mentioned reader gets exactly one notification.",
    "params": [
      {
        "name": "eventData",
        "type": "array",
        "desc": "Keys: `user_ids`, `notification` (a `Notification` model), `key`, `comment`, `feed`."
      }
    ],
    "related": [
      "fluent_community/notification/comment/notifed_to_author"
    ]
  },
  "fluent_community/notification/comment/notifed_to_other_users": {
    "summary": "Fires after other participants on a post get a notification about a new top-level comment.",
    "details": "This one differs from the other three. Its `notification` value is the raw attribute array used as a template, not a `Notification` model, because core creates a separate row for each recipient. So code that reads `$notification->content` fails here. It runs only for top-level comments, never for replies. `user_ids` combines newly notified users with subscribers of existing notifications that were updated. The bundled push notification module listens here too and handles the array form.",
    "params": [
      {
        "name": "eventData",
        "type": "array",
        "desc": "Keys: `user_ids`, `key`, `notification` (a plain attribute array, not a model), `comment`, `feed`."
      }
    ],
    "related": [
      "fluent_community/notification/comment/notifed_to_author"
    ]
  },
  "fluent_community/notification/comment/notifed_to_thread_commetenter": {
    "summary": "Fires after participants in a reply thread get a notification about a new reply.",
    "details": "The hook name has a spelling mistake. It is part of the public API, so this page uses the name as written. It runs only for replies, that is, comments with a `parent_id`. There are two call sites. One updates an existing `child_comment_added` notification and marks it unread again. The other creates a new one. Neither passes a `created` key. To tell them apart, check `$notification->wasRecentlyCreated`.",
    "params": [
      {
        "name": "eventData",
        "type": "array",
        "desc": "Keys: `user_ids`, `notification` (a `Notification` model), `key`, `comment`, `feed`."
      }
    ],
    "related": [
      "fluent_community/notification/comment/notifed_to_author"
    ]
  },
  "fluent_community/notifications_api_response": {
    "summary": "Filters the paged notification list response.",
    "details": "This endpoint serves the full notification centre, ordered by `updated_at` with the newest first. Notifications are combined and bumped, not duplicated, so the order shows the last activity, not the creation time. `unread_count` comes from a separate query over all unread notifications. The status or type filter on the list does not change it.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload: the `notifications` paginator and `unread_count`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters, including `status` and `notification_type`."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/unread_notifications_api_response"
    ]
  },
  "fluent_community/notify_profile_feed_new_post": {
    "summary": "Action Scheduler job that emails a member's followers about a new profile post.",
    "details": "Pro only, part of the Followers module. The `fluent_community/profile_feed/created` listener schedules it two minutes after a profile post goes live. The handler queues it again for each batch, so it fires more than once for an author with many followers. The second argument is the position in the follower list; it is 0 on the first run.",
    "params": [
      {
        "name": "feedId",
        "type": "int",
        "desc": "ID of the profile post."
      },
      {
        "name": "lastUserId",
        "type": "int",
        "desc": "Highest follower ID already emailed; 0 on the first batch."
      }
    ],
    "related": [
      "fluent_community/profile_feed/created"
    ]
  },
  "fluent_community/on_wp_init": {
    "summary": "Fires on WordPress `init`, after the FluentCommunity application has booted.",
    "details": "Core registers its `init` callback in the `plugins_loaded` callback, right after `fluent_community/portal_loaded` fires. So modules that register on `portal_loaded` are already in place. On `init`, core first repairs a stale database schema, then fires this hook. Use it for anything that must wait for `init`: rewrite rules, registered types, or code that needs the current user.",
    "params": [
      {
        "name": "app",
        "type": "\\FluentCommunity\\Framework\\Foundation\\Application",
        "desc": "The plugin application container."
      }
    ],
    "related": [
      "fluent_community/portal_loaded"
    ]
  },
  "fluent_community/onboarding_settings_api_response": {
    "summary": "Filters the payload of the first-run onboarding wizard.",
    "details": "Core builds it from the general settings plus a check for the other Fluent plugins: `has_fluentcrm`, `has_fluentsmtp` and `has_fluentcart`. The matching `install_*` keys default to `yes`, so the wizard offers to install them. It also holds the current administrator's name and email address for the newsletter opt-in. `subscribe_to_newsletter` defaults to `yes`, so both are sent unless the administrator opts out. Filter them out if you do not want that.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "A single `settings` key that holds the wizard state."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body."
  },
  "fluent_community/paywall_added": {
    "summary": "Fires after a FluentCart product is attached to a space or course as a paywall.",
    "details": "When it runs, the product ID is already saved in the space's `settings.cart_product_ids`. Core listens and finds or creates the product's FluentCommunity integration feed, so that a paid order grants access. That listener is what makes the paywall work. The hook needs FluentCart. Without FluentCart, the whole route group does not exist.",
    "params": [
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\BaseSpace",
        "desc": "The space or course that gets the paywall."
      },
      {
        "name": "productId",
        "type": "int",
        "desc": "The FluentCart product ID."
      }
    ],
    "related": [
      "fluent_community/paywall_removed",
      "fluent_community/product_integration_feed_created"
    ]
  },
  "fluent_community/paywall_removed": {
    "summary": "Fires after a FluentCart product is detached from a space or course.",
    "details": "The third argument is the raw request payload, and core reads one key from it. Unless `revoke_access` is exactly `yes`, the core listener returns at once. The product's integration feed then keeps granting access to the space, even though the paywall is gone. So removing the paywall and revoking access are separate decisions.",
    "params": [
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\BaseSpace",
        "desc": "The space or course that lost the paywall."
      },
      {
        "name": "productId",
        "type": "int",
        "desc": "The FluentCart product ID."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload. `revoke_access` decides whether core updates the integration feed."
      }
    ],
    "related": [
      "fluent_community/paywall_added",
      "fluent_community/product_integration_feed_updated"
    ]
  },
  "fluent_community/pinned_posts_api_response": {
    "summary": "Filters the pinned or trending posts shown next to the activity list.",
    "details": "The first argument is a flat list of at most five items, not a wrapped payload. Each item has `id`, `message` (a 100-character excerpt), `permalink`, `xprofile` and `created_at`. The same filter serves two queries. When `$isTrending` is true and there is no space, it returns the last seven days ordered by engagement. Otherwise it returns posts flagged with `priority = 1`. On the global activity feed, the space ID can be `null` and `$isTrending` can be `false`.",
    "params": [
      {
        "name": "posts",
        "type": "array",
        "desc": "The formatted pinned posts, at most five."
      },
      {
        "name": "spaceId",
        "type": "int",
        "desc": "The space being listed, or `null` for the global activity feed."
      },
      {
        "name": "isTrending",
        "type": "bool",
        "desc": "Whether the trending query was used instead of the pinned query."
      }
    ],
    "returns": "The list of formatted posts.",
    "related": [
      "fluent_community/activities_api_response"
    ]
  },
  "fluent_community/portal/not_logged_in": {
    "summary": "Fires when a logged-out visitor opens a portal URL on a community that is not publicly accessible.",
    "details": "The redirect runs on the next line, followed by `exit()`. So a callback cannot cancel the redirect or change where it goes. Use this hook to log the visit or to set a cookie before the visitor leaves. `$authUrl` is the auth URL an administrator set, unless it points back into the portal. Otherwise it is the internal auth page with a `redirect_to` back to the requested path. With no internal auth page, it is `wp_login_url()`.",
    "params": [
      {
        "name": "authUrl",
        "type": "string",
        "desc": "The URL the visitor is about to be sent to."
      }
    ],
    "related": [
      "fluent_community/portal/viewed",
      "fluent_community/auth/login_url"
    ]
  },
  "fluent_community/portal/viewed": {
    "summary": "Fires once per portal page load, after the logged-out check and before the profile-status and role checks.",
    "details": "It takes no arguments and does not tell you who is viewing, so resolve the current user yourself. It runs after the logged-out redirect. So a guest reaches it only on a publicly accessible portal. It runs before the pending, deactivated and role checks. So it also fires for a member whom those checks then stop with an error page. REST API traffic from the SPA does not fire it; only the full-page render does.",
    "related": [
      "fluent_community/portal/not_logged_in",
      "fluent_community/portal_render_for_user"
    ]
  },
  "fluent_community/portal_action_{action}": {
    "summary": "Dynamic action that fires for the value of the portal action query parameter on any portal URL.",
    "details": "This is the plugin's front-controller extension point. `?fcom_action=my_thing` on a portal URL fires `fluent_community/portal_action_my_thing`. The parameter name can also be a custom key from the `FLUENT_COMMUNITY_ACTION_KEY` constant or the `fluent_community/action_query_key` filter; `fcom_action` always works. Core reads the key from `$_REQUEST` and sanitises the value with `sanitize_text_field()`. The hook runs at the top of `renderFullApp()`. That is before the logged-out redirect, the profile-status checks and the role gate. So a handler receives unauthenticated requests and must do its own capability and nonce checks. Core registers `auth`, `signed_url`, `reactivate_account` and `announcement_email`. Pro adds `download_document` and `incoming_webhook`.",
    "params": [
      {
        "name": "requestData",
        "type": "array",
        "desc": "The raw `$_GET` superglobal, not sanitised."
      }
    ],
    "related": [
      "fluent_community/rendering_path_ssr_{pathParts}"
    ]
  },
  "fluent_community/portal_data_vars": {
    "summary": "Filters the render payload for a portal page: title, meta, asset lists and inline JavaScript variables.",
    "details": "This is the server-side partner of `fluent_community/portal_vars`. The payload already holds that data under `js_vars.fluentComAdmin`. Use this filter to add a stylesheet or module script to the portal, because headless rendering ignores `wp_enqueue_style()`. Add entries to the `css_files` and `js_files` maps. Key each entry by handle, with a `url` (and `deps` for scripts). When `route_group` is `admin`, core swaps the whole bundle for the admin application here. The lesson video gate adds its tracker at priority 11, and Pro adds its module styles at priority 20. To see the final list, register later than 20.",
    "params": [
      {
        "name": "dataVars",
        "type": "array",
        "desc": "The render payload, including `title`, `og_title`, `description`, `featured_image`, `css_files`, `js_files`, `header_js_files`, `js_vars`, `route_group`, `current_route` and `theme_color`."
      }
    ],
    "returns": "`array`: the payload. `portal_page.php` reads several keys without checking them, so merge into the array; do not replace it.",
    "related": [
      "fluent_community/portal_vars",
      "fluent_community/before_portal_rendered"
    ]
  },
  "fluent_community/portal_footer": {
    "summary": "Prints near the end of `<body>` on the standalone portal page, after `fluent_community/before_js_loaded`.",
    "details": "It fires from `app/Views/portal_page.php`. Pro's `ShortCodeHandler::renderApp()` also fires it, but nothing calls that method. On non-headless renders it runs before `wp_footer()`. In headless mode, core prints the SPA module script tags from a callback on this hook at the default priority. So use a later priority for code that must come after the bundle. Pro prints its custom JS snippet here at priority 999. Core also prints the colour customiser script here. The theme-framed portal uses `fluent_community/template_footer` instead.",
    "related": [
      "fluent_community/portal_head",
      "fluent_community/template_footer"
    ]
  },
  "fluent_community/portal_head": {
    "summary": "Prints inside the `<head>` of the standalone portal page, after the plugin's colour variables.",
    "details": "This is the head hook for the standalone SPA page. It fires from `app/Views/portal_page.php`, the template used when the portal renders itself and not through a WordPress theme. For the theme-framed portal, use `fluent_community/template_header`. Pro registers its custom CSS on both. Echo your output directly; the return value is ignored.",
    "related": [
      "fluent_community/template_header",
      "fluent_community/portal_footer"
    ]
  },
  "fluent_community/portal_head_meta": {
    "summary": "Prints inside `<head>` of the standalone portal page, after the SEO and Open Graph tags.",
    "details": "It fires only on the branch that skips `wp_head()`. That is when `fluent_community/portal_page_headless` stays at its default `true`. With classic rendering this hook never runs. So also attach anything essential to `fluent_community/portal_head`, which fires on both branches. It runs after the description, `og:` and `twitter:` tags, the canonical link, the JSON-LD block and the `theme-color` tag. It suits robots directives. Pro's sitemap module prints a `noindex` tag here.",
    "params": [
      {
        "name": "landingRoute",
        "type": "string",
        "desc": "The resolved route group for the request, for example `feed_view`, `course_view`, `user_profile`, or empty."
      }
    ],
    "related": [
      "fluent_community/portal_head",
      "fluent_community/render_default_touch_icon"
    ]
  },
  "fluent_community/portal_header": {
    "summary": "Renders the portal header bar for a given render context.",
    "details": "Core attaches the default header renderer, as it does for the sidebar. So your callbacks add to the header and do not replace it. `$context` is `headless`, `wp`, or `block_editor`. The sidebar also has an `ajax` context; the header does not. To add items inside the default header, use the smaller hooks `fluent_community/before_header_menu_items` and `fluent_community/after_header_right_menu_items`.",
    "params": [
      {
        "name": "context",
        "type": "string",
        "desc": "Render context: `headless`, `wp`, or `block_editor`."
      }
    ],
    "related": [
      "fluent_community/portal_sidebar"
    ]
  },
  "fluent_community/portal_html": {
    "summary": "Renders the portal application markup inside the `.fluent_com` wrapper of the standalone portal page.",
    "details": "Core attaches the `portal.portal` view at the default priority. That view draws the header, the sidebar column and the `#fluent_com_portal` mount point that the Vue app takes over. A callback you add prints after that markup. To replace the app shell, remove the core action first. Only `app/Views/portal_page.php` fires this hook. The WordPress frame templates and the Gutenberg block build the same structure inline and do not fire it.",
    "related": [
      "fluent_community/before_portal_dom",
      "fluent_community/portal_header"
    ]
  },
  "fluent_community/portal_loaded": {
    "summary": "Fires on `plugins_loaded` once the FluentCommunity application container exists.",
    "details": "This is the earliest safe extension point. The container, the helper functions and Action Scheduler are available. WordPress `init` has not run yet, so do not register post types, taxonomies or translations here. Core loads its own `Modules/` from this hook, and Pro boots from it. That is why Pro modules are always available by the time `fluent_community/on_wp_init` runs.",
    "params": [
      {
        "name": "app",
        "type": "\\FluentCommunity\\Framework\\Foundation\\Application",
        "desc": "The plugin application container."
      }
    ],
    "related": [
      "fluent_community/on_wp_init"
    ]
  },
  "fluent_community/portal_notices": {
    "summary": "Filters the list of notice blocks shown above the main community feed.",
    "details": "It is part of the `portal_vars` payload and is empty by default. The Vue app renders each entry with `v-html`, at the top of the all-feeds route only. Space, course and profile pages do not show them. So each entry must be a complete, trusted HTML fragment. Escape any user-supplied content before it reaches the filter.",
    "params": [
      {
        "name": "notices",
        "type": "array",
        "desc": "HTML fragments to render, one per notice. Empty by default."
      }
    ],
    "returns": "`array`: a flat list of HTML strings.",
    "related": [
      "fluent_community/portal_vars"
    ]
  },
  "fluent_community/portal_page_headless": {
    "summary": "Filters whether the portal page renders without the WordPress theme head and footer.",
    "details": "Core returns `false`, but `Modules\\FeaturesHandler` adds `__return_true` at once. So headless is the effective default on every install. When it is true, `portal_page.php` skips `wp_head()` and `wp_footer()` and prints its own meta tags. The assets are then printed by hand from `fluent_community/rendering_headless_portal`. Return `false` to use classic rendering. Then WordPress enqueueing applies, and theme and plugin head output reaches the portal. The name has nothing to do with `app/Views/headless_page.php`, which is the auth page template.",
    "params": [
      {
        "name": "isHeadless",
        "type": "bool",
        "desc": "Whether to skip the WordPress head and footer. `false` in core, forced to `true` by `FeaturesHandler`."
      }
    ],
    "returns": "`bool`: core checks it for truthiness. Returning `false` switches the portal to classic rendering.",
    "related": [
      "fluent_community/rendering_headless_portal",
      "fluent_community/portal_head_meta"
    ]
  },
  "fluent_community/portal_render_for_user": {
    "summary": "Fires on a full portal render for a signed-in member with an active profile.",
    "details": "It runs only after the status and role checks pass, and only when an `XProfile` exists. Guests and blocked, pending or deactivated members never reach it. For site administrators, core uses it to schedule the daily and hourly Action Scheduler jobs again if they are missing. So it also works as the plugin's \"someone is here, keep cron alive\" signal. Pro's leaderboard module renews the member's points here. It runs on every portal page load, so keep the work cheap.",
    "params": [
      {
        "name": "xprofile",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The viewing member's profile."
      }
    ],
    "related": [
      "fluent_community/portal/viewed"
    ]
  },
  "fluent_community/portal_route_type": {
    "summary": "Filters whether portal routes are path-based or hash-based.",
    "details": "The default is `WebHistory`, the HTML5 history mode. The only other value the code understands is `hash`. With `hash`, `Helper::baseUrl()` builds `#/path` URLs and the Vue router switches to hash mode. The value reaches the SPA as `portal_vars.routing_system`. Nothing in the shipped free or Pro code returns `hash`.",
    "params": [
      {
        "name": "type",
        "type": "string",
        "desc": "`WebHistory` by default; `hash` for hash routing."
      }
    ],
    "returns": "`string`: `WebHistory` or `hash`. `Helper::baseUrl()` treats any other value as `WebHistory`, but the router receives it unchanged.",
    "related": [
      "fluent_community/base_url",
      "fluent_community/app_route_paths"
    ]
  },
  "fluent_community/portal_settings_menu_items": {
    "summary": "Filters the sections listed in the portal's admin settings navigation.",
    "details": "The default list is empty for anyone who is not a site administrator. So a callback that always appends shows its entry to moderators and course admins too. Check `Helper::isSiteAdmin()` yourself. Entries are keyed by slug and have `label`, `route` and an `icon_svg` string. The SPA renders `icon_svg` as raw markup. The result reaches the admin SPA as `portalSettingsMenus`. The route must also exist in the Vue router, or the entry leads nowhere. Core's migration and MCP modules and Pro's webhooks module add their sections this way.",
    "params": [
      {
        "name": "menuItems",
        "type": "array",
        "desc": "Settings sections keyed by slug, each with `label`, `route` and `icon_svg`. Empty for non-administrators."
      }
    ],
    "returns": "`array`: the sections map, in order.",
    "related": [
      "fluent_community/portal_data_vars"
    ]
  },
  "fluent_community/portal_sidebar": {
    "summary": "Renders the portal's left sidebar navigation for a given render context.",
    "details": "Core attaches the sidebar renderer itself. So a callback you add prints after the sidebar and does not replace it. The `$context` argument tells you where the sidebar is drawn. It is `headless` for the SPA and `wp` for the theme frame templates. It is `block_editor` for the Gutenberg block in edit mode. It is `ajax` when `OptionController::getSidebarMenuHtml()` buffers the markup for a client-side refresh.",
    "params": [
      {
        "name": "context",
        "type": "string",
        "desc": "Render context: `headless`, `wp`, `block_editor`, or `ajax`."
      }
    ],
    "related": [
      "fluent_community/portal_header"
    ]
  },
  "fluent_community/portal_slug": {
    "summary": "Filters the URL segment that the community portal is served from.",
    "details": "It runs after core applies the stored setting and the `FLUENT_COMMUNITY_PORTAL_SLUG` constant. So a callback overrides even the constant. An empty string puts the portal at the site root. The slug feeds both the rewrite rules and every generated portal URL. If you change it at runtime without flushing rewrites, links stop resolving.",
    "params": [
      {
        "name": "slug",
        "type": "string",
        "desc": "The portal slug, `portal` by default."
      }
    ],
    "returns": "`string`: the slug, without leading or trailing slashes. An empty string serves the portal from the site root."
  },
  "fluent_community/portal_supported_query_params": {
    "summary": "Filters which query parameters make a root-level request count as a portal request.",
    "details": "It applies to one narrow case: a portal mounted at the site root, with an empty request path and a query string. If no parameter matches, the request goes on to the normal WordPress home page. This stops the portal from taking over every query-string URL on the site. Parameters that start with `fcom_`, and the portal action key, always match, whatever this list holds. The defaults are `customizer_panel`, `create_space` and `status`.",
    "params": [
      {
        "name": "supportedParams",
        "type": "array",
        "desc": "Query parameter names that identify a portal request. Core casts the value to an array before use."
      }
    ],
    "returns": "`array`: a flat list of parameter names, compared with a strict `in_array()`.",
    "related": [
      "fluent_community/app_route_paths"
    ]
  },
  "fluent_community/portal_vars": {
    "summary": "Filters the complete configuration payload passed to the portal Vue application.",
    "details": "This is the main extension point for the front end. Everything the SPA knows passes through here: the current user, enabled features, permissions, URLs and translated strings. Core modules and Pro both use it to add their own keys. Several narrower filters run while core builds this array. So they run before any callback attached here, and you can override them from it. Core adds two sets of keys after the filter: `welcome_banner`, and `auth_url` and `allow_signup` for logged-out visitors. You cannot filter those here. The result is printed into the page, so do not add secrets.",
    "params": [
      {
        "name": "portalVars",
        "type": "array",
        "desc": "The portal configuration payload, including `auth`, `permissions`, `features`, `urls`, `i18n` and `rest`."
      }
    ],
    "returns": "`array`: the payload. Merge into it; do not replace it. Removing keys that the SPA expects breaks the portal.",
    "related": [
      "fluent_community/portal_notices",
      "fluent_community/date_time_i18n",
      "fluent_community/max_media_per_post"
    ]
  },
  "fluent_community/post_order_options": {
    "summary": "Filters the sort options offered for post listings.",
    "details": "The defaults are new activity, latest, oldest, popular, likes, alphabetical and unanswered. The keys have two jobs. They fill the portal dropdowns. They are also the list of allowed keys that `Feed::scopeCustomOrderBy()` and the sanitizer check. So removing a key stops that sort everywhere. Adding a key makes it selectable and accepted. The scope has no branch for the new key and passes it to `fluent_community/custom_order_by`, so build the ordering there. Pro adds `following` this way. `$context` is `feed` or `user`.",
    "params": [
      {
        "name": "options",
        "type": "array",
        "desc": "Sort keys mapped to translated labels."
      },
      {
        "name": "context",
        "type": "string",
        "desc": "`feed` for space and global listings, `user` for profile feeds."
      }
    ],
    "returns": "`array`: a map of sort key to label, in display order.",
    "related": [
      "fluent_community/custom_order_by",
      "fluent_community/comment_order_options"
    ]
  },
  "fluent_community/post_report_added_async": {
    "summary": "Runs as an Action Scheduler task that emails moderators about a reported or auto-flagged post.",
    "details": "The handler queues it in the `fluent-community` group as soon as the report is created. If the send loop comes near its time limit, the task queues itself again. So it can fire several times for one report, and each run resumes after `$lastUserId`. Recipients are community admins and moderators, plus the admins of the post's space, all with an active profile. The handler skips the reporting user and undeliverable addresses. It returns without sending if the report or its post has been deleted. Pro only.",
    "params": [
      {
        "name": "reportId",
        "type": "int",
        "desc": "ID of the moderation record."
      },
      {
        "name": "lastUserId",
        "type": "int",
        "desc": "Resume point: this run mails only users with a higher ID. `0` the first time."
      }
    ],
    "related": [
      "fluent_community/comment_report_added_async",
      "fluent_community/content_moderation/created"
    ]
  },
  "fluent_community/preview_metadata_pre_fetch": {
    "summary": "Lets a callback supply link preview data instead of fetching the remote page.",
    "details": "Return an array to skip the HTTP request. Core writes your array into the same object cache entry that a real fetch fills, for an hour by default. Core uses only arrays. Anything else, a `WP_Error` included, is ignored, and the fetch goes ahead. Use the same shape the parser makes: `title`, `image`, `description`, `icon`, `type` and `url`. The post stores it as it is in `meta.media_preview`. Core checks the cache before this filter, so the filter does not run for a URL that is already cached.",
    "params": [
      {
        "name": "preempted",
        "type": "mixed",
        "desc": "`null` by default."
      },
      {
        "name": "url",
        "type": "string",
        "desc": "The URL being previewed, with any trailing slash removed."
      }
    ],
    "returns": "An `array` of preview data to skip the remote fetch, or `null` to let it run. Core ignores values that are not arrays.",
    "related": [
      "fluent_community/feed_oembed_api_response"
    ]
  },
  "fluent_community/privacy_settings_api_response": {
    "summary": "Filters the payload of the privacy settings screen.",
    "details": "It holds the privacy settings. Among them are the visibility values that the `fluent_community/can_view_*` filters receive at runtime: profile page visibility, members page status and leaderboard member visibility. It also holds the self-deactivation switch. Changing values here changes the form, not the checks. To change behaviour, filter the single capability hooks.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "A single `settings` key."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/can_view_members_page",
      "fluent_community/can_view_user_profile"
    ]
  },
  "fluent_community/pro_upgrade_base_url": {
    "summary": "Filters where every \"Upgrade to Pro\" link in the portal points.",
    "details": "Only the base URL passes through the filter. Core then appends the UTM parameters with `add_query_arg()`. So your own query string stays, but core always adds the plugin's `utm_*` values on top. Use it to point the links at a reseller or an internal page. Core drops blank parameters before it builds the URL.",
    "params": [
      {
        "name": "baseUrl",
        "type": "string",
        "desc": "The upgrade page URL, `https://fluentcommunity.co/pricing/` by default."
      }
    ],
    "returns": "`string`: an absolute URL. Core appends UTM parameters to whatever you return."
  },
  "fluent_community/product_integration_feed_created": {
    "summary": "Fires when core creates a new FluentCommunity integration feed on a FluentCart product.",
    "details": "Core creates a feed only when the product has no enabled FluentCommunity integration that listens for `order_paid_done`. If one exists, core adds the space to it and fires `fluent_community/product_integration_feed_updated` instead. The first argument can be `null` when the record could not be created. The arguments are IDs, not models. The second argument is the product ID here, while the update hook passes the space ID.",
    "params": [
      {
        "name": "integrationId",
        "type": "int",
        "desc": "ID of the created `ProductMeta` integration row, or `null` if creation failed."
      },
      {
        "name": "productId",
        "type": "int",
        "desc": "The FluentCart product that the integration belongs to."
      }
    ],
    "related": [
      "fluent_community/product_integration_feed_updated",
      "fluent_community/paywall_added"
    ]
  },
  "fluent_community/product_integration_feed_updated": {
    "summary": "Fires when a space or course is added to or removed from a product's integration feed.",
    "details": "Adding and removing both use this one hook, and the arguments do not say which happened. Check the integration's `space_ids` or `course_ids` if you need to know. Core keeps courses under `course_ids` and community spaces under `space_ids`, based on the space type. The second argument is the space ID. The create hook passes the product ID there instead.",
    "params": [
      {
        "name": "integrationId",
        "type": "int",
        "desc": "ID of the updated `ProductMeta` integration row."
      },
      {
        "name": "spaceId",
        "type": "int",
        "desc": "The space or course that was added or removed."
      }
    ],
    "related": [
      "fluent_community/product_integration_feed_created",
      "fluent_community/paywall_removed"
    ]
  },
  "fluent_community/profile_all_memberships_api_response": {
    "summary": "Filters the list of space IDs that a member actively belongs to.",
    "details": "The payload holds bare IDs under a `memberships` key, not space models. The portal uses it to set the membership state of many spaces at once. Only active memberships count. Secret spaces appear only when the viewer is the profile owner or a community moderator.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The response payload, with a `memberships` list of space IDs."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "All request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/profile_spaces_api_response"
    ]
  },
  "fluent_community/profile_comments_api_response": {
    "summary": "Filters the comment listing shown on a member profile.",
    "details": "The list holds the member's published comments, newest first, with paging. Posts in deleted spaces are left out. For other viewers, the list holds only comments on `text` posts that the viewer may read and whose author is active. The profile owner and community moderators see comments on all post types, lessons included. The payload holds the paginator and the profile. The parent posts are already transformed by `FeedsHelper::transformFeedsCollection()`, in place on each comment's `post` relation.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload: `comments` paginator and `xprofile`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/comments_api_response"
    ]
  },
  "fluent_community/profile_courses_api_response": {
    "summary": "Filters the courses listed on a member's profile.",
    "details": "The list holds published courses in which the member has an active enrolment. The query leaves out secret courses unless the viewer is the profile owner or a community moderator, so the filter never receives them for other viewers. Enrolment and progress are computed for the profile owner, not the viewer. Each course passes through the by-reference `fluent_community/course` action first.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "One key, `courses`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body.",
    "related": [
      "fluent_community/course",
      "fluent_community/courses_api_response"
    ]
  },
  "fluent_community/profile_deactivated": {
    "summary": "Fires when a member deactivates their community profile.",
    "details": "Deactivation sets `xprofile.status` to an empty string, not to a `deactivated` value. It also stores `_fcom_deactivated_at` on the WordPress user. The WordPress account itself does not change. It needs either the `can_deactive_account` privacy setting or site-admin rights. The profile is already saved when the hook runs. Reactivation fires `fluent_community/reactivate_account`.",
    "params": [
      {
        "name": "xprofile",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The profile, already saved with an empty status."
      }
    ],
    "related": [
      "fluent_community/reactivate_account"
    ]
  },
  "fluent_community/profile_feed/created": {
    "summary": "Fires after `fluent_community/feed/created` for a new post with no space.",
    "details": "It fires right after `fluent_community/feed/created` when `$feed->space_id` is empty. Unlike `fluent_community/space_feed/created`, only `FeedsController::store()` fires it. So a profile post created in code through `FeedsHelper::createFeed()` fires only the generic hook. Pro's Followers module sends the follower email from it.",
    "params": [
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post that went live; `space_id` is empty."
      }
    ],
    "related": [
      "fluent_community/space_feed/created",
      "fluent_community/feed/created"
    ]
  },
  "fluent_community/profile_link_providers_api_response": {
    "summary": "Filters the social link providers returned to the admin profile-links screen.",
    "details": "The response holds every registered provider, disabled ones too, so the screen can switch them back on. `ProfileHelper::socialLinkProviders(true)` is the enabled-only version that profiles use. Each provider has `title`, `icon_svg`, `placeholder`, `domain` and `enabled`.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The response payload, with a `providers` map keyed by provider slug."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "All request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/social_link_providers",
      "fluent_community/update_profile_link_providers"
    ]
  },
  "fluent_community/profile_notification_pref_api_response": {
    "summary": "Filters the notification preferences data for a member.",
    "details": "It backs the notification settings screen. The payload holds `user_globals` cast to an object, the member's space groups and the per-space preferences. It also holds the digest day as a full weekday name and the default messaging email frequency. That frequency is `no` when messaging email is off globally. The `announcement_*` keys carry the member's announcement email choices. Members also reach this screen from a signed link in an email, and that link can log them in automatically.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload: `user_globals`, `spaceGroups`, `space_prefs`, `digestEmailDay`, `default_messaging_email_frequency`, `crm_email_status`, `push_available`, `announcement_enabled`, `announcement_allowed` and `announcement_space_ids`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array."
  },
  "fluent_community/profile_spaces_api_response": {
    "summary": "Filters the spaces listed on a member profile.",
    "details": "Only active memberships appear. Secret spaces appear only to the profile owner and to community moderators. When a space hides its member count, viewers without `can_view_members` see a count of zero. Courses are not in this list; the separate profile courses endpoint serves them.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The response payload, with a `spaces` collection."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "All request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/profile_all_memberships_api_response"
    ]
  },
  "fluent_community/profile_view_data": {
    "summary": "Filters the profile payload that the member profile page receives.",
    "details": "This is the main extension point for profiles, and Pro uses it most. Pro adds follower counts, custom fields, scheduled posts and moderation flags here. The handler trims the payload by visibility before the filter runs. When the viewer may not see the profile, the bio, website, social links and join date are absent. The account management keys appear only for the profile owner or a site admin. `profile_navs` is the tab list. `profile_nav_actions` is an empty array that extensions can fill.",
    "params": [
      {
        "name": "profile",
        "type": "array",
        "desc": "The profile payload, including `profile_navs` and `profile_nav_actions`."
      },
      {
        "name": "xprofile",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The profile being viewed."
      },
      {
        "name": "isAdmin",
        "type": "bool",
        "desc": "Whether the viewer is a site administrator. Optional: several Pro callbacks register for two arguments only."
      }
    ],
    "returns": "`array`: the profile payload. If you remove keys that the portal expects, the profile page breaks.",
    "related": [
      "fluent_community/update_profile_data",
      "fluent_community/xprofile_public_fields"
    ]
  },
  "fluent_community/public_display_name": {
    "summary": "Filters the name that the community shows for a member in public places.",
    "details": "The default is the community profile's `display_name`, with the WordPress user's `display_name` as the fallback. `User::getPublicDisplayName()` exists to keep a legal name out of notifications and emails. A careless override can leak that name again. The filter runs once per name lookup, with no caching. On a notification digest or an activity list, that is once per row, so keep the callback free of queries.",
    "params": [
      {
        "name": "name",
        "type": "string",
        "desc": "The resolved public name."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The member whose name is being resolved."
      }
    ],
    "returns": "`string`: the display name. Callers escape it; this function does not."
  },
  "fluent_community/pwa/background_color": {
    "summary": "Filters the PWA splash screen background color for one color mode.",
    "details": "A background color that an admin sets in the PWA settings wins over the portal body color of each mode. The manifest holds one static value, so an explicit choice applies to every mode. Without one, Pro uses the mode's portal body color, with a fallback of #ffffff (light) or #2B2E33 (dark).",
    "params": [
      {
        "name": "color",
        "type": "string",
        "desc": "Hex color for this mode."
      },
      {
        "name": "mode",
        "type": "string",
        "desc": "Either \"light\" or \"dark\"."
      }
    ],
    "returns": "A hex color string.",
    "related": [
      "fluent_community/pwa/theme_color"
    ]
  },
  "fluent_community/pwa/description": {
    "summary": "Filters the description field of the PWA web app manifest.",
    "details": "The default is the site tagline from get_bloginfo('description'). Pro casts the result to a string.",
    "params": [
      {
        "name": "description",
        "type": "string",
        "desc": "Manifest description, the site tagline by default."
      }
    ],
    "returns": "The manifest description string.",
    "related": [
      "fluent_community/pwa/orientation",
      "fluent_community/pwa/theme_color"
    ]
  },
  "fluent_community/pwa/install_button_icon": {
    "summary": "Filters the inline SVG glyph on the portal install entry.",
    "details": "Pro returns the shipped default unchanged. It treats anything a callback returns as untrusted and passes it through CustomSanitizer::sanitizeSvg(). That sanitizer's allowlist drops stroke-linecap, stroke-linejoin and aria-hidden, so a replacement glyph should not rely on them. The sanitizer returns the markup unchanged for users with the `unfiltered_html` capability. So admins and members can see different icons. Use stroke=\"currentColor\" so the icon follows the portal color mode.",
    "params": [
      {
        "name": "icon",
        "type": "string",
        "desc": "Inline SVG markup for the install glyph."
      }
    ],
    "returns": "Inline SVG markup. Pro sanitizes it unless it is byte-identical to the default.",
    "related": [
      "fluent_community/pwa/install_button_text"
    ]
  },
  "fluent_community/pwa/install_button_text": {
    "summary": "Filters the label on the portal \"Install App\" entry.",
    "details": "It applies only to the install entry inside the portal, not to the manifest. Pro casts the result to a string.",
    "params": [
      {
        "name": "buttonText",
        "type": "string",
        "desc": "Button label, \"Install App\" by default."
      }
    ],
    "returns": "The button label string.",
    "related": [
      "fluent_community/pwa/install_button_icon"
    ]
  },
  "fluent_community/pwa/orientation": {
    "summary": "Filters the screen orientation lock declared in the PWA manifest.",
    "details": "The default is `portrait`, because the portal is a feed-first phone layout. Fullscreen video releases the lock on its own, so lesson playback still works. Sites that need rotation can return `any`. Pro checks the value against the manifest spec list: `any`, `natural`, `portrait`, `landscape`, `portrait-primary`, `portrait-secondary`, `landscape-primary`, `landscape-secondary`. Any other value falls back to `portrait`, with no warning.",
    "params": [
      {
        "name": "orientation",
        "type": "string",
        "desc": "Orientation lock, `portrait` by default."
      }
    ],
    "returns": "One of the eight allowed manifest orientation values. Pro replaces any other string with `portrait`.",
    "related": [
      "fluent_community/pwa/description"
    ]
  },
  "fluent_community/pwa/theme_color": {
    "summary": "Filters the PWA theme color (the title bar and browser chrome) for one color mode.",
    "details": "Pro calls it separately for each mode. The default follows the portal top-bar background of the active color schema, not the brand button color. So the installed app window blends into the portal header. When no schema color resolves, it falls back to #ffffff (light) or #2B2E33 (dark).",
    "params": [
      {
        "name": "color",
        "type": "string",
        "desc": "Hex color for this mode."
      },
      {
        "name": "mode",
        "type": "string",
        "desc": "Either \"light\" or \"dark\"."
      }
    ],
    "returns": "A hex color string.",
    "related": [
      "fluent_community/pwa/background_color"
    ]
  },
  "fluent_community/question_types": {
    "summary": "Filters the list of quiz question types offered in the lesson editor.",
    "details": "The default list has nine types: `single_choice`, `multiple_choice`, `true_false`, `written_answer`, `fill_in_the_blank`, `ordering`, `matching`, `image_matching` and `rating_scale`. The list drives the editor only. It reaches the portal as `question_types` in the portal variables, and grading never reads it. The grader handles each type in its own code. Adding an entry here does not teach the grader a new type. Removing one does not stop a saved question of that type from being graded.",
    "params": [
      {
        "name": "types",
        "type": "array",
        "desc": "List of type maps, each with `value`, `label` and `description`."
      }
    ],
    "returns": "The list of question types. Each is an array with `value`, `label` and `description` keys.",
    "related": [
      "fluent_community/quiz/submitted"
    ]
  },
  "fluent_community/quiz/exportable_result_row": {
    "summary": "Filters one row of the course quiz-results export.",
    "details": "It runs once per quiz result in `GET /admin/courses/{course_id}/export/quiz-results`. A student has one result per quiz, which holds their latest attempt. The keys are column headings, not slugs: Student Name, Email, Username, Quiz, Score, Grade, Total Attempts and Submitted At. Adding a key adds a column. Email is empty unless the current user has the `list_users` capability. The export holds at most 5000 results.",
    "params": [
      {
        "name": "row",
        "type": "array",
        "desc": "Column heading => value map for one result."
      },
      {
        "name": "result",
        "type": "\\FluentCommunityPro\\App\\Modules\\Quiz\\QuizModel",
        "desc": "The result, with `xprofile`, `user` and `lesson` loaded."
      },
      {
        "name": "courseId",
        "type": "int",
        "desc": "The course the export was requested for."
      }
    ],
    "returns": "The row map to write to the export.",
    "related": [
      "fluent_community/quiz/exportable_result_rows"
    ]
  },
  "fluent_community/quiz/exportable_result_rows": {
    "summary": "Filters the whole quiz-results export after every row is built.",
    "details": "It runs once, after `fluent_community/quiz/exportable_result_row` has run for each result. Use it to reorder, add or drop rows. Use the single-row filter to change one row.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The response payload. Its `results` key holds the list of rows."
      },
      {
        "name": "results",
        "type": "\\FluentCommunity\\Framework\\Database\\Orm\\Collection",
        "desc": "The `QuizModel` collection the rows were built from."
      },
      {
        "name": "courseId",
        "type": "int",
        "desc": "The course the export was requested for."
      }
    ],
    "returns": "The export payload array.",
    "related": [
      "fluent_community/quiz/exportable_result_row"
    ]
  },
  "fluent_community/quiz/submitted": {
    "summary": "Fires after a student submits a quiz and the attempt is scored and saved.",
    "details": "It fires on every submission, re-attempts included. A student has one result row per quiz, which each attempt overwrites. The attempt counter is in `$quizResult->meta['attempts']`. The row is saved, so `$quizResult->score` (0 to 100) and `$quizResult->status` are stored. The status is `pending` while written answers wait for manual grading, and `fluent_community/quiz/graded` fires later. Otherwise it is `passed` or `failed` when the lesson has a passing score enabled, and `published` when not. If the lesson meta sets `hide_result`, the correct and incorrect flags are removed from `$quizResult->message` before this runs. That change is made on the object only; the stored row keeps the flags.",
    "params": [
      {
        "name": "quizResult",
        "type": "\\FluentCommunityPro\\App\\Modules\\Quiz\\QuizModel",
        "desc": "The saved result: score, status, meta and per-question message map."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The student who submitted."
      },
      {
        "name": "quiz",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The quiz lesson that was answered."
      }
    ],
    "related": [
      "fluent_community/question_types"
    ]
  },
  "fluent_community/rate_limit/comments_per_minute": {
    "summary": "Filters how many comments a member may post in a rolling one-minute window.",
    "details": "The default is 5. The check is `count >= limit` over comments created in the last 60 seconds. So the default lets five comments through and refuses the sixth. Site admins are exempt before the filter runs. When the limit is reached, the callback throws; it does not return a structured error.",
    "params": [
      {
        "name": "limitPerMinute",
        "type": "int",
        "desc": "Comments allowed per rolling minute, 5 by default."
      }
    ],
    "returns": "`int`: the limit. A very large value turns comment rate limiting off in practice.",
    "related": [
      "fluent_community/disable_duplicate_comment_check"
    ]
  },
  "fluent_community/rate_limit/media_upload_per_minute": {
    "summary": "Sets how many uploads one member may make per minute.",
    "details": "The default is 10. Core counts upload requests in a locked counter per member, not media rows. The window is a fixed minute that starts at the member's first upload. A request that is refused is not counted. If the lock times out, the upload is refused. Site administrators are exempt before the filter runs. Over the limit, the core listener throws an exception. The upload endpoint turns it into a 429 error, and the MCP upload into a `WP_Error`.",
    "params": [
      {
        "name": "limitPerMinute",
        "type": "int",
        "desc": "Uploads allowed per minute. 10 by default."
      }
    ],
    "returns": "`int`. The limit.",
    "related": [
      "fluent_community/check_rate_limit/media_upload",
      "fluent_community/rate_limit/posts_per_5_minutes"
    ]
  },
  "fluent_community/rate_limit/posts_per_5_minutes": {
    "summary": "Filters how many posts a member may create in a rolling five-minute window.",
    "details": "The default is 5. The check is `count >= limit` over posts created in the last 300 seconds. So a member can create exactly the returned number of posts, and the next one is refused. Site admins are exempt before the filter runs. When the limit is reached, the callback throws; it does not return a structured error.",
    "params": [
      {
        "name": "limitPer5Minutes",
        "type": "int",
        "desc": "Posts allowed per rolling five minutes, 5 by default."
      }
    ],
    "returns": "`int`: the limit.",
    "related": [
      "fluent_community/rate_limit/comments_per_minute",
      "fluent_community/check_rate_limit/create_post"
    ]
  },
  "fluent_community/reactions_api_response": {
    "summary": "Filters the list of members who liked a post or a comment.",
    "details": "One filter serves both endpoints: `GET /feeds/{id}/reactions` and `GET /comments/{id}/reactions`. The arguments do not tell them apart, so check the reactions themselves if you need to. The list holds only `like` reactions, at most 100, with no paging. Reactions with no profile row are left out.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload with a `reactions` collection."
      },
      {
        "name": "reactions",
        "type": "\\FluentCommunity\\Framework\\Database\\Orm\\Collection",
        "desc": "The reactions, with `xprofile` loaded."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/survey_voters_api_response"
    ]
  },
  "fluent_community/reactivate_account": {
    "summary": "Fires when a member reactivates a profile they deactivated.",
    "details": "The member reaches it through the portal action URL, not the REST API. It fires only when three checks pass: the nonce is valid, the status is empty, and the `can_deactive_account` privacy setting is still on. If you turn that setting off, deactivated members cannot come back. The profile is already saved as `active`. The handler deletes the `_fcom_deactivated_at` user meta right after the hook. The request then redirects to the portal home.",
    "params": [
      {
        "name": "xprofile",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The profile, already saved as active."
      }
    ],
    "related": [
      "fluent_community/profile_deactivated"
    ]
  },
  "fluent_community/recache_color_schema": {
    "summary": "Signals that the cached portal colour CSS is stale and needs a rebuild.",
    "details": "`Utility::getColorCssVariables()` fires it when a `cached_css` value exists but a different plugin version generated it. That usually means an upgrade. It asks for a rebuild. Core itself does nothing with it. Pro answers by clearing the cached option, generating the light and dark CSS again and saving it. The stale CSS is still returned for the current request. The rebuild takes effect on the next one.",
    "related": [
      "fluent_community/color_schmea_config"
    ]
  },
  "fluent_community/remove_medias_by_url": {
    "summary": "Asks core to delete the media records that match a set of public URLs.",
    "details": "It is an action, and core's `CleanupHandler` does the work: it finds the media rows for the URLs and queues their files for removal. Fire it yourself when you replace an image that FluentCommunity owns. Spaces, space groups, profiles, lock screens and Pro quizzes all do. The optional `$wheres` array accepts `sub_object_id`, `user_id` and `object_sources`. Each one narrows the lookup, so a shared URL does not delete media that belongs to another record or user. Without them, every matching row is removed.",
    "params": [
      {
        "name": "mediaUrls",
        "type": "array",
        "desc": "Public media URLs to remove. An empty array does nothing."
      },
      {
        "name": "wheres",
        "type": "array",
        "desc": "Optional limits: `sub_object_id`, `user_id` and `object_sources` (a list)."
      }
    ],
    "related": [
      "fluent_community/feed/media_deleted"
    ]
  },
  "fluent_community/remove_old_notifications": {
    "summary": "Fires once a day to delete notifications older than a month.",
    "details": "The `fluent_community_daily_jobs` handler fires it. The core callback deletes notifications whose `updated_at` is more than a month old, with their subscriber rows. It works in batches of 100 and keeps going until none are left or the request has used about 30 seconds. A large backlog can therefore take more than one day. When no old notifications are left, it also deletes feed meta rows `_last_email_user_id` and `_last_mention_email_user_id` older than a week. It takes no arguments. It runs in an Action Scheduler request, so there is no current user.",
    "related": [
      "fluent_community_daily_jobs"
    ]
  },
  "fluent_community/render_default_touch_icon": {
    "summary": "Filters whether the portal prints an `apple-touch-icon` link to the WordPress site icon.",
    "details": "Two conditions must hold before core reaches it. The portal must use headless rendering, where `wp_head()` is skipped, and the site must have a site icon. Pro's PWA module returns `false`, so its own manifest icons win. That is the usual reason to filter it.",
    "params": [
      {
        "name": "render",
        "type": "bool",
        "desc": "Whether to print the touch icon link. `true` by default."
      }
    ],
    "returns": "`bool`: core checks it for truthiness.",
    "related": [
      "fluent_community/portal_head_meta"
    ]
  },
  "fluent_community/rendering_feed_model": {
    "summary": "Filters a post model after core prepares it for output and before it is serialised.",
    "details": "It is the last step of `FeedsHelper` post formatting. It runs after core attaches the comment-like state, reaction and bookmark state, survey vote state, document download URLs and SEO title. It fires for every post in every list and for single posts, so keep the callback fast. `$config` describes what the caller asked for, including the viewer's interaction map. Read it; do not query again.",
    "params": [
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The prepared post model."
      },
      {
        "name": "config",
        "type": "array",
        "desc": "Formatting context, including `interactions` for the current viewer."
      }
    ],
    "returns": "`\\FluentCommunity\\App\\Models\\Feed`: the model. Return the model itself, not an array, because callers use it as an object."
  },
  "fluent_community/rendering_headless_portal": {
    "summary": "Fires while a portal page is prepared in headless mode, in place of the classic asset enqueue.",
    "details": "Headless mode is the shipped default, because `Modules\\FeaturesHandler` returns `true` from `fluent_community/portal_page_headless`. In this mode WordPress asset enqueueing is skipped. Core answers this hook by registering callbacks on `fluent_community/portal_head`, `fluent_community/before_js_loaded` and `fluent_community/portal_footer`. Those callbacks print the stylesheet and module script tags by hand. If you replace the core callback, you must print those assets yourself. When the filter returns false, `PortalHandler::loadClassicPortalAssets()` runs instead and this hook never fires. Despite the name, it has nothing to do with `app/Views/headless_page.php`.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The render payload, including `css_files`, `js_files`, `header_js_files` and `js_vars`."
      }
    ],
    "related": [
      "fluent_community/portal_page_headless",
      "fluent_community/portal_head"
    ]
  },
  "fluent_community/rendering_path_ssr_{pathParts}": {
    "summary": "Dynamic action that fires for the first segment of the requested portal path, before the SPA renders.",
    "details": "The placeholder is `$pathParts[0]`, the segment right after the portal slug. So `/portal/checkout/x` fires `fluent_community/rendering_path_ssr_checkout`. Use this hook to render a route on the server instead of handing it to the Vue app. The FluentCart checkout, Pro's certificate verification page and Pro's sitemap generator use it. Like `fluent_community/portal_action_{action}`, it fires before every access check. On a root-mounted install, also register the segment through `fluent_community/app_route_paths`. Otherwise the URL does not route to the portal at all.",
    "params": [
      {
        "name": "pathParts",
        "type": "array",
        "desc": "The requested path split on `/`, including the first segment."
      }
    ],
    "related": [
      "fluent_community/app_route_paths",
      "fluent_community/portal_action_{action}"
    ]
  },
  "fluent_community/report/after_delete": {
    "summary": "Fires right after a moderator deletes a moderation report.",
    "details": "The model instance is still in memory and you can read its attributes. The row is gone, so relations no longer resolve and nothing you save on it persists. The plugin deletes only this report; other reports filed against the same content stay. It also fires for course review reports, but only when the delete succeeds. Pro only.",
    "params": [
      {
        "name": "report",
        "type": "\\FluentCommunityPro\\App\\Models\\Moderation",
        "desc": "The deleted report, still populated in memory."
      }
    ],
    "related": [
      "fluent_community/report/before_delete"
    ]
  },
  "fluent_community/report/before_delete": {
    "summary": "Fires right before a moderator deletes a moderation report.",
    "details": "This is the last point where you can read the report and its relations. Deleting a report does not change the content it was filed against. For example, an unpublished post stays unpublished. For a course review report it fires inside the course lock, and only when the review is approved. Reports removed together with their post or comment do not fire it. Pro only.",
    "params": [
      {
        "name": "report",
        "type": "\\FluentCommunityPro\\App\\Models\\Moderation",
        "desc": "The report about to be deleted."
      }
    ],
    "related": [
      "fluent_community/report/after_delete"
    ]
  },
  "fluent_community/report/{status}": {
    "summary": "Fires after a moderator sets the status of a report.",
    "details": "The placeholder is one of `published`, `unpublished`, `pending`, `rejected`, `flagged` or `ignored`. The controller validates it before the update. For a post or comment, only `unpublished` unpublishes the content, and every other status publishes it. Pro listens on `fluent_community/report/unpublished` to record a strike against the author. The new status goes to every report filed against the same content, not only this one. When the plugin approves content that was held back, the normal creation hooks fire first. So a post can reach `fluent_community/feed/created` from here. Course review reports also fire it, with the review as the content. Hiding a review that is already hidden does not fire it. Pro only.",
    "params": [
      {
        "name": "report",
        "type": "\\FluentCommunityPro\\App\\Models\\Moderation",
        "desc": "The moderation record, saved with the new status and with `updated_by` in its meta."
      },
      {
        "name": "content",
        "type": "mixed",
        "desc": "The `Feed`, `Comment` or course review the report is about. It can be `null` if the content was deleted."
      }
    ],
    "related": [
      "fluent_community/report/before_delete",
      "fluent_community/content_flagged"
    ]
  },
  "fluent_community/report_reasons": {
    "summary": "Filters the reasons a member can pick when reporting a post or comment.",
    "details": "The defaults are harassment, spam, offensive, incorrect space, against community rules, and other. The plugin stores the key as it is in the moderation record's `reason` column. If you rename a key, reports already filed under the old key lose their label. The default labels use the `fluent-community` text domain, so translate the reasons you add yourself.",
    "params": [
      {
        "name": "reasons",
        "type": "array",
        "desc": "Reason keys mapped to translated labels."
      }
    ],
    "returns": "`array`, a map of stored key to display label.",
    "related": [
      "fluent_community/content_moderation/created"
    ]
  },
  "fluent_community/reserved_usernames": {
    "summary": "Filters the list of usernames that members cannot claim.",
    "details": "The default list is large and covers administrative, role and routing names. The check lowercases the candidate and then runs a strict `in_array()` against the list. Entries with capital letters never match, so add lowercase entries. The check runs together with a minimum length of three characters and a uniqueness check against existing WordPress logins. Removing entries is risky: several defaults collide with portal route segments.",
    "params": [
      {
        "name": "reservedNames",
        "type": "array",
        "desc": "Lowercase reserved usernames."
      }
    ],
    "returns": "`array`: a flat list of lowercase strings."
  },
  "fluent_community/scheduled_posts_api_response": {
    "summary": "Filters the GET /scheduled-posts response.",
    "details": "Each post in the paginated list has already been through `FeedsHelper::transformFeed()`. So it has the same shape as a post in a normal feed listing.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload with a paginated `feeds` key."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/feed/rescheduled"
    ]
  },
  "fluent_community/section/before_deleted": {
    "summary": "Fires just before a course section is deleted.",
    "details": "The order differs between the two call sites. Deleting a course fires this before the section's lessons are removed. Deleting one section fires this, deletes the section row, and then walks the lessons. On that path the section no longer exists when the per-lesson hooks run. Pro uses it to cancel drip emails.",
    "params": [
      {
        "name": "section",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseTopic",
        "desc": "The section about to be deleted."
      }
    ],
    "related": [
      "fluent_community/lesson/before_deleted"
    ]
  },
  "fluent_community/section/reactions_count_updated": {
    "summary": "Fires when a section's drip offset changes, normally on a structured course.",
    "details": "It has nothing to do with reactions. Structured courses release each section a number of days after the student enrols. The section row stores that offset in its reused `reactions_count` column, hence the name. The hook fires only when `reactions_count` is dirty. The request field is accepted only on a structured course. Setting a release date resets the offset to 0, and setting an offset clears the release date. So the two hooks rarely fire for the same save. Pro listens to reschedule the section email when that email is on.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course the section belongs to."
      },
      {
        "name": "section",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseTopic",
        "desc": "The section, already saved with the new offset."
      }
    ],
    "related": [
      "fluent_community/section/scheduled_at_updated"
    ]
  },
  "fluent_community/section/scheduled_at_updated": {
    "summary": "Fires when a section's release date changes on a scheduled course.",
    "details": "It fires only when `scheduled_at` is dirty, so only when the date actually moved. The request field is accepted only on a scheduled course. Pro cancels and re-queues the section email in response, but only if that section's email is on.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course the section belongs to."
      },
      {
        "name": "section",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseTopic",
        "desc": "The section, already saved with the new date."
      }
    ],
    "related": [
      "fluent_community/section/reactions_count_updated",
      "fluent_community/section/update_data"
    ]
  },
  "fluent_community/section/update_data": {
    "summary": "Filters a section's attributes on save, and can reject the save.",
    "details": "By default only `title` and `status` are accepted. A scheduled course also accepts `scheduled_at`, and a structured course accepts `reactions_count`, the drip offset in days. A field the course type does not accept never reaches the filter. Return a `WP_Error` to stop the save; its messages go back to the caller. Pro uses this to refuse turning on a section email that has no release date or drip offset. Pro also writes the email subject and body into `meta`. When the email setting changes, Pro fires the init or unschedule notification action from inside this filter. Run at a later priority if you need the final array.",
    "params": [
      {
        "name": "sectionData",
        "type": "array",
        "desc": "The accepted fields: `title`, `status`, and `scheduled_at` or `reactions_count`."
      },
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course the section belongs to."
      },
      {
        "name": "section",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseTopic",
        "desc": "The section before the new values are filled."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload, including any `meta` the form sent."
      }
    ],
    "returns": "`array`: the attributes to fill onto the section. Return a `WP_Error` to reject the save with a message.",
    "related": [
      "fluent_community/section/scheduled_at_updated",
      "fluent_community/section/reactions_count_updated"
    ]
  },
  "fluent_community/seo/comment_limit": {
    "summary": "Filters how many comments a post page loads for crawlers, which caps both its JSON-LD and its pre-rendered body.",
    "details": "The default is 100, and core clamps it to zero or more. Core queries the thread once per request, oldest first. That one limited set feeds both the schema.org graph in the page head and the server-rendered comment list. So this value is the upper bound for each. `fluent_community/seo/pre_render_comment_limit` can cut the rendered list further. It has no effect on the comments that the portal SPA or the REST API return; the SPA fetches the full thread itself. It replaces `fluent_community/seo/ld_comment_limit`, which limited only the JSON-LD. Replies nest under their parent within the limited set. So a low limit can leave replies without their parent.",
    "params": [
      {
        "name": "limit",
        "type": "int",
        "desc": "Maximum comments to load, 100 by default."
      }
    ],
    "returns": "The comment limit as an integer.",
    "page": "rendering",
    "related": [
      "fluent_community/seo/pre_render_comment_limit"
    ]
  },
  "fluent_community/seo/pre_render_comment_limit": {
    "summary": "Filters how many top-level comments the server-rendered post page prints for crawlers and first paint.",
    "details": "The default is 50, and core casts it to an integer. It cuts top-level comments only, after the thread is loaded. Each kept comment still has all of its loaded replies, so the rendered count can be higher than the limit. It works inside the set that `fluent_community/seo/comment_limit` already limits. So raising it past that limit has no effect. The JSON-LD in the page head does not change.",
    "params": [
      {
        "name": "limit",
        "type": "int",
        "desc": "Maximum top-level comments to render, 50 by default."
      }
    ],
    "returns": "The top-level comment limit as an integer.",
    "page": "rendering",
    "related": [
      "fluent_community/seo/comment_limit"
    ]
  },
  "fluent_community/settings_menu": {
    "summary": "Collects the entries shown in the settings section of the sidebar.",
    "details": "It starts as an empty array, and nothing in either plugin adds to it. The section is therefore absent unless something hooks in. Core reads it once per sidebar build. It reaches the portal as `settingsItems` in `fluent_community/sidebar_menu_groups_config`. The user argument is `false` for a logged-out visitor.",
    "params": [
      {
        "name": "settingsMenu",
        "type": "array",
        "desc": "The settings entries. Empty by default."
      },
      {
        "name": "userModel",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The current user, or `false` for a guest."
      }
    ],
    "returns": "`array`. The settings entries.",
    "related": [
      "fluent_community/sidebar_menu_groups_config",
      "fluent_community/main_menu_items"
    ]
  },
  "fluent_community/sidebar_link/after_delete": {
    "summary": "Fires after a custom portal sidebar link is deleted.",
    "details": "You still receive the in-memory model, but the row is already gone from the database.",
    "params": [
      {
        "name": "link",
        "type": "\\FluentCommunity\\App\\Models\\SidebarLink",
        "desc": "The deleted link."
      }
    ],
    "related": [
      "fluent_community/sidebar_link/before_delete"
    ]
  },
  "fluent_community/sidebar_link/before_delete": {
    "summary": "Fires just before a custom portal sidebar link is deleted.",
    "details": "The record is still readable here. Only delete has hooks; saving a link fires no matching hook.",
    "params": [
      {
        "name": "link",
        "type": "\\FluentCommunity\\App\\Models\\SidebarLink",
        "desc": "The link about to be deleted."
      }
    ],
    "related": [
      "fluent_community/sidebar_link/after_delete"
    ]
  },
  "fluent_community/sidebar_menu_groups_config": {
    "summary": "Filters the complete data set that the portal sidebar renders from.",
    "details": "`Utility::getPortalSidebarData()` applies it. That function feeds both the server-rendered sidebar and the `menu_links_groups` payload of the app-vars endpoint. So a change here shows up in both. Several narrower filters have already run at this point, among them `fluent_community/main_menu_items` and `fluent_community/settings_menu`. You can override their results from here. The second argument is the resolved user model, or `null` for guests.",
    "params": [
      {
        "name": "config",
        "type": "array",
        "desc": "Sidebar data: `primaryItems`, `spaceGroups`, `settingsItems`, `topInlineLinks`, `bottomLinkGroups`, `is_admin`, `has_color_scheme`, `context`."
      },
      {
        "name": "userModel",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The current user, or `null` for a guest."
      }
    ],
    "returns": "`array`: the sidebar data. The template reads every key, so merge into the array; do not replace it.",
    "related": [
      "fluent_community/will_render_default_sidebar_items",
      "fluent_community/main_menu_items"
    ]
  },
  "fluent_community/sidebar_menu_html_api_response": {
    "summary": "Filters the response of the endpoint that renders the sidebar HTML again for the SPA.",
    "details": "Core builds the `sidebar_html` string by firing `fluent_community/portal_sidebar` with the `ajax` context into an output buffer. That is why the sidebar wrapper hooks do not run on this path. `auth_spaces` holds the viewer's spaces keyed by slug; for a moderator it holds every space. Each space already has `permissions`, `membership`, the rendered description and topics. For guests it is an empty object.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "`sidebar_html` and `auth_spaces`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body. The SPA replaces the sidebar with `sidebar_html` as is.",
    "related": [
      "fluent_community/portal_sidebar",
      "fluent_community/app_vars_api_response"
    ]
  },
  "fluent_community/skip_no_conflict": {
    "summary": "Filters whether the lesson editor skips its stylesheet no-conflict pass.",
    "details": "Return `true`, and core dequeues no stylesheet on the editor page. Use it when the editor really needs a theme or plugin stylesheet. The second argument is always the string `styles`; this hook does not cover scripts. To leave scripts alone too, return `true` from `fluent_com_editor/skip_no_conflict`. That stops the whole sweep before core registers either pass.",
    "params": [
      {
        "name": "isSkip",
        "type": "bool",
        "desc": "Whether to skip the dequeue pass. `false` by default."
      },
      {
        "name": "context",
        "type": "string",
        "desc": "Always `styles` at the only call site."
      }
    ],
    "returns": "`bool`: core checks it for truthiness.",
    "related": [
      "fluent_community/asset_listed_slugs"
    ]
  },
  "fluent_community/smartcode_fallback": {
    "summary": "Sets what replaces a smart code that the parser cannot read.",
    "details": "Core applies it in three cases, all of them broken codes: an empty code, a code with no dot, and a code with an empty value key. A well-formed code with no data behind it does not reach this filter. A well-formed code whose group core does not know goes to `fluent_community/smartcode_group_callback_{group}` instead. The default is the matched text itself, so an unreadable code appears as written. Return an empty string to remove such codes. The user can be `null`.",
    "params": [
      {
        "name": "match",
        "type": "string",
        "desc": "The full matched code, including its delimiters."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The user the codes are parsed for, or `null`."
      }
    ],
    "returns": "`string`. The replacement text, which core inserts as it is.",
    "related": [
      "fluent_community/smartcode_group_callback_{dataKey}"
    ]
  },
  "fluent_community/smartcode_group_callback_{dataKey}": {
    "summary": "Resolves smart codes of a group that core does not handle.",
    "details": "The suffix is the part before the first dot, so `{{crm.company}}` reaches `fluent_community/smartcode_group_callback_crm`. It is the default branch of the parser. The built-in groups `site`, `user`, `community`, `section`, `lesson` and `course` never reach it. The first argument is the raw matched code, not the default value. If you return it unchanged, the code stays visible. The default from the code arrives as the third argument. Core applies any trailing transformer, such as `ucfirst`, to what you return. Core does not escape values from this filter, so escape them yourself.",
    "params": [
      {
        "name": "match",
        "type": "string",
        "desc": "The full matched code, including delimiters."
      },
      {
        "name": "valueKey",
        "type": "string",
        "desc": "The part after the group name and before any default or transformer."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "desc": "The fallback written in the code after the first pipe. Empty when there is none."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The user the codes are parsed for, or `null`."
      }
    ],
    "returns": "`string`. The resolved value. A falsy return skips the transformer step.",
    "related": [
      "fluent_community/smartcode_fallback"
    ]
  },
  "fluent_community/social_link_providers": {
    "summary": "Filters the social link providers that members can add to their profile.",
    "details": "The map is keyed by provider slug. Each entry has `title`, `icon_svg`, `placeholder`, `domain` and `enabled`. Saved links are stored under these keys in `xprofile.meta.social_links`. If you rename a key, links already saved under the old key are orphaned. After the filter, the function sets `enabled` on every entry from a stored option and overwrites your value. When nothing is saved, the enabled providers are Instagram, Twitter/X, YouTube, LinkedIn and Facebook. So adding a provider here does not switch it on.",
    "params": [
      {
        "name": "links",
        "type": "array",
        "desc": "Provider definitions keyed by slug."
      }
    ],
    "returns": "`array`: the provider map. The function runs each `icon_svg` through `CustomSanitizer::sanitizeSvg()` after the filter, and the portal renders it as markup.",
    "related": [
      "fluent_community/profile_link_providers_api_response",
      "fluent_community/update_profile_link_providers"
    ]
  },
  "fluent_community/space": {
    "summary": "Passes a formatted space by reference, so you can extend its data before it reaches the portal.",
    "details": "Core fires it with `do_action_ref_array()`, so declare the parameter as `&$space` and change the model in place. It runs on three paths: the single-space fetch, the all-spaces list, and the sidebar build when the portal renders. Each time it runs right after `formatSpaceData()`. That method adds `permissions`, `membership`, `topics` and `header_links`, and `lockscreen_config` for non-admins. It is also a list hook, so it can run dozens of times per request. Keep callbacks free of queries.",
    "params": [
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The formatted space, passed by reference."
      }
    ],
    "related": [
      "fluent_community/space_api_response",
      "fluent_community/space_header_links"
    ]
  },
  "fluent_community/space/before_delete": {
    "summary": "Runs just before a space and its content are deleted.",
    "details": "This is the last point where the space row and its membership rows exist. Right after this hook, core deletes the members and the space row. It then deletes the posts one at a time, through the same hooks as a single post delete (`fluent_community/feed/before_deleted` and `fluent_community/feed/deleted`). Those listeners also clean up each post's comments, reactions and media. Posts that do not fit in the request are deleted by a background job. Pro's space pages module deletes the space's pages from this hook.",
    "params": [
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space about to be deleted."
      }
    ],
    "related": [
      "fluent_community/space/deleted"
    ]
  },
  "fluent_community/space/create_data": {
    "summary": "Filters the attributes that a new space is created from.",
    "details": "Core applies it before `Space::create()`, so anything you add must be a real column or a cast attribute. The `settings` are already sanitised and checked against the chosen privacy. `serial` is already the next position in the parent group. The filter takes one argument only. It does not get the request payload, so read the request yourself if you need it. The cover photo, logo, OG image and topics are attached after this array and are not part of it.",
    "params": [
      {
        "name": "spaceData",
        "type": "array",
        "desc": "The attributes to create the space with: `title`, `slug`, `privacy`, `description`, `settings`, `parent_id`, `serial`."
      }
    ],
    "returns": "`array`. The attribute map.",
    "related": [
      "fluent_community/space/created",
      "fluent_community/space/update_data"
    ]
  },
  "fluent_community/space/created": {
    "summary": "Runs after a new space is created, with its images claimed, its creator added as admin and its topics synced.",
    "details": "It fires only for spaces created through `SpaceController::create()`. Spaces made by migrations, seeders or direct model writes do not reach it. The second argument is the request payload. Core has cleaned only its `title`, `slug` and `privacy`; other keys arrive as sent. It carries fields such as `topic_ids` and image URLs that are not columns on the model.",
    "params": [
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The newly created space."
      },
      {
        "name": "data",
        "type": "array",
        "desc": "The creation payload from the request, with `title`, `slug` and `privacy` cleaned."
      }
    ],
    "related": [
      "fluent_community/space/updated"
    ]
  },
  "fluent_community/space/deleted": {
    "summary": "Runs after a space and all its posts have been deleted, with only the space ID.",
    "details": "The model and its content are gone, so capture what you need in `fluent_community/space/before_delete`. Core fires it once the last post is deleted. For a large space that happens later, in a background job, not in the delete request. A guard stops a repeated job from firing it twice. Deleting by ID uses the slug endpoint, so both routes fire it once.",
    "params": [
      {
        "name": "spaceId",
        "type": "int",
        "desc": "ID of the deleted space."
      }
    ],
    "related": [
      "fluent_community/space/before_delete"
    ]
  },
  "fluent_community/space/join_requested": {
    "summary": "Fires when a member's request to join a space that is not public waits for approval.",
    "details": "The membership row already exists with `status = pending`. The member is attached but not yet active. Only self-service joins reach it. When an admin adds a member, core creates an active row and fires `fluent_community/space/joined` instead. The later approval of this request also fires `fluent_community/space/joined`. Secret spaces refuse the join before the hook. Core emails the space admins from here. The third argument is always `self` at the only call site.",
    "params": [
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space the member asked to join."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the member who asked."
      },
      {
        "name": "by",
        "type": "string",
        "desc": "How the request came about; `self` at the only current call site."
      }
    ],
    "related": [
      "fluent_community/space/joined",
      "fluent_community/space/join_status_for_private"
    ]
  },
  "fluent_community/space/join_status_for_private": {
    "summary": "Sets the membership status that a self-service join gives in a space that is not public.",
    "details": "The default is `pending`, which makes the join wait for approval. Return `active` to admit the member at once, for example after a purchase. Nothing in either plugin hooks this filter. Core accepts only `pending` or `active`; any other value becomes `pending`. A `pending` result is refused when the space does not accept join requests (`can_request_join` is not `yes`). Community admins and moderators skip the filter and always join as active. Secret spaces refuse other members before the filter runs. The status decides whether `fluent_community/space/join_requested` or `fluent_community/space/joined` fires.",
    "params": [
      {
        "name": "status",
        "type": "string",
        "desc": "`pending` by default."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space being joined."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The joining member."
      }
    ],
    "returns": "`string`. `pending` or `active`. Core turns any other value into `pending`.",
    "related": [
      "fluent_community/space/join_requested",
      "fluent_community/space/joined"
    ]
  },
  "fluent_community/space/joined": {
    "summary": "Fires once a user holds an active membership row in a community space.",
    "details": "Course spaces never reach this hook. `Helper::addToSpace()` sends them to `fluent_community/course/enrolled` instead. It does not fire for a join request that lands as `pending`. That fires `fluent_community/space/join_requested`, and the later approval fires this hook. Only `Helper::addToSpace()` passes the fourth argument. It passes the new row, or the existing row that it reactivated. The controller paths and the Pro FluentCRM bulk action pass three arguments, so treat the fourth as optional.",
    "params": [
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space that was joined."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the new member."
      },
      {
        "name": "by",
        "type": "string",
        "desc": "How the membership came about: `self`, `by_admin`, `automation`, or an integration key."
      },
      {
        "name": "created",
        "type": "\\FluentCommunity\\App\\Models\\SpaceUserPivot",
        "desc": "The membership row: new, or an existing row that `Helper::addToSpace()` reactivated. Missing on the other call sites."
      }
    ],
    "related": [
      "fluent_community/space/user_left",
      "fluent_community/course/enrolled"
    ]
  },
  "fluent_community/space/member/role_updated": {
    "page": "spaces",
    "summary": "Runs after an existing member's role in a space is changed and saved.",
    "details": "It fires from the admin add-member endpoint only. It fires when an admin changes an active member's role. It also fires when an admin approves a pending member with a role that differs from the stored one. In that case it fires right after `fluent_community/space/joined` for the same user, so a promotion on approval reaches both hooks. Core passes the pivot, not the user, so read `$pivot->user_id` and `$pivot->role`.",
    "params": [
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space whose membership changed."
      },
      {
        "name": "pivot",
        "type": "\\FluentCommunity\\App\\Models\\SpaceUserPivot",
        "desc": "The membership row, already saved with the new role."
      }
    ],
    "related": [
      "fluent_community/space/joined"
    ]
  },
  "fluent_community/space/meta_fields": {
    "summary": "Collects extra settings sections for a space's settings screen.",
    "details": "It starts as an empty array. Each contributor adds one entry, keyed by a provider slug, with `section_title`, a `settings` array of current values and a `fields` array of form field definitions. On save, the values come back through `fluent_community/space/update_meta_settings_{provider}`, so both must use the same key. Instead of filtering directly, you can use `FluentExtendApi::addMetaBox()`. It wires both sides up for you and works for spaces and courses. If nothing is added, the screen shows no extra settings.",
    "params": [
      {
        "name": "metaFields",
        "type": "array",
        "desc": "Settings sections keyed by provider slug. Empty by default."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space whose settings are shown."
      }
    ],
    "returns": "`array`. The sections map. An empty array makes the endpoint return `meta_settings` as `null`.",
    "related": [
      "fluent_community/course/meta_fields"
    ]
  },
  "fluent_community/space/update_data": {
    "summary": "Filters the data that a space is about to be updated with.",
    "details": "Core applies it just before `BaseSpace::updateCustomData()`. The cover photo and logo URLs are already matched to claimed media. The array is the request payload, not a column map: it can hold `topic_ids` and image URLs next to real columns. The same array goes on to `fluent_community/space/updated`. After this filter, core turns an empty `parent_id` into an empty string, which removes the space from its group. A `null` `parent_id` leaves the group unchanged.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "The update payload, including non-column keys such as `topic_ids`, `cover_photo` and `logo`."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space as currently stored."
      }
    ],
    "returns": "`array`. The update payload.",
    "related": [
      "fluent_community/space/updated",
      "fluent_community/space/create_data"
    ]
  },
  "fluent_community/space/update_meta_settings_{metaProvider}": {
    "summary": "Delivers the submitted values of one extra settings section on a space.",
    "details": "The suffix is the provider slug that the section used in `fluent_community/space/meta_fields`. The two must match, or the values never arrive. It fires once per provider in the request. By then the space itself is saved and `fluent_community/space/updated` has run. The values arrive as submitted, so sanitise them yourself. `FluentExtendApi::addMetaBox()` wires both halves up for you.",
    "params": [
      {
        "name": "metaData",
        "type": "array",
        "desc": "The submitted values of this provider's section, not sanitised."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space that was updated."
      }
    ],
    "related": [
      "fluent_community/space/meta_fields",
      "fluent_community/course/update_meta_settings_{metaProvider}"
    ]
  },
  "fluent_community/space/updated": {
    "summary": "Runs after a space is saved.",
    "details": "Two call sites pass different second arguments. `SpaceController::update()` passes the filtered request payload. It fires on every save through that endpoint, even when nothing changed. `BaseSpace::updateCustomData()` passes the map of changed attributes, and only when something changed. That call also needs `type == 'community'`, so updates to courses, space groups and sidebar links stay silent. A save through the controller calls `updateCustomData()` too, so it can fire the hook twice. Check what you received before you read keys from the second argument.",
    "params": [
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space after saving."
      },
      {
        "name": "data",
        "type": "array",
        "desc": "Either the request payload or the changed attributes, depending on the call site."
      }
    ],
    "related": [
      "fluent_community/space/created"
    ]
  },
  "fluent_community/space/user_left": {
    "page": "spaces",
    "summary": "Fires after a membership row is removed from a community space.",
    "details": "It covers members who leave, admin removals and FluentCRM removals; the `$by` argument tells them apart. An admin who declines a pending join request does not fire it. As with joining, course spaces go elsewhere: they fire `fluent_community/course/student_left`. The pivot row is already deleted when callbacks run. The core paths also rebuild the user's cached space list first. The Pro FluentCRM paths do not.",
    "params": [
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space the user left."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the member who left."
      },
      {
        "name": "by",
        "type": "string",
        "desc": "What caused the removal: `self`, `by_admin`, or `automation`."
      }
    ],
    "related": [
      "fluent_community/space/joined"
    ]
  },
  "fluent_community/space_api_response": {
    "summary": "Filters the single-space response.",
    "details": "The space has been through `formatSpaceData()` and `fluent_community/space` before the filter runs. It therefore has `permissions`, `membership`, `topics` and `header_links`. For anyone who is not a space admin, it also has `lockscreen_config`, and its links are narrowed to what the viewer may see. A secret space that the viewer is not a member or admin of returns the same 404 as a missing space. The filter never sees it.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload with a `space` key."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/space",
      "fluent_community/spaces_api_response"
    ]
  },
  "fluent_community/space_document_title_label": {
    "summary": "Sets the \"Documents\" label in a space's header menu.",
    "details": "Core reaches it only for spaces where the viewer's permissions include `can_view_documents`. That needs Pro, the document library turned on for the space, and an access setting that lets the viewer in. It renames the menu entry only. The route name and the API paths do not change.",
    "params": [
      {
        "name": "label",
        "type": "string",
        "desc": "Menu label. \"Documents\" by default."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\BaseSpace",
        "desc": "The space that the header is built for."
      }
    ],
    "returns": "The menu label string.",
    "related": [
      "fluent_community/space_media_title_label"
    ]
  },
  "fluent_community/space_feed/created": {
    "summary": "Fires after `fluent_community/feed/created` for a new post in a space.",
    "details": "It always fires right after `fluent_community/feed/created`, and only when `$feed->space_id` is set. On the controller path, a profile post fires `fluent_community/profile_feed/created` instead. Use it when your callback would otherwise check `$feed->space_id`. Core sends the space email notification from it.",
    "params": [
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post that went live; `space_id` is always set."
      }
    ],
    "related": [
      "fluent_community/feed/created"
    ]
  },
  "fluent_community/space_feed/email_notify_sub_query": {
    "summary": "Passes the recipient sub-query for space post emails by reference, so you can add recipients.",
    "details": "Core fires it with `do_action_ref_array()` from two places. The first is the cheap `exists()` check that decides whether to queue the mail job at all. The second is the batch job that selects the recipients. The same hook fires at both, so one callback covers both. At this point the query is an inner group over `User` that works with `orWhere`. In the batch job, the outer query also requires an active space membership and an active profile. Recipients you add cannot get around those rules there. The `exists()` check has no such outer rules.",
    "params": [
      {
        "name": "query",
        "type": "\\FluentCommunity\\Framework\\Database\\Orm\\Builder",
        "desc": "The recipient sub-query, passed by reference."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post the email is about."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space the post belongs to."
      },
      {
        "name": "types",
        "type": "array",
        "desc": "Notification event keys being matched: `np_by_member`, plus `np_by_admin` when the author is a space admin or moderator."
      }
    ],
    "related": [
      "fluent_community/email_notify_new_posts"
    ]
  },
  "fluent_community/space_feed/updated": {
    "summary": "Fires after `fluent_community/feed/updated` for an edited post in a space.",
    "details": "It fires right after `fluent_community/feed/updated` when the edited post belongs to a space. Only the full editor endpoint fires it. `patchFeed()`, which changes sticky, priority, comment locking and the list/unlist status, fires only the generic hook. It passes no change set. Read `getChanges()` from the model, or listen to the generic hook if you need the dirty map.",
    "params": [
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post after saving; `space_id` is set."
      }
    ],
    "related": [
      "fluent_community/feed/updated",
      "fluent_community/space_feed/created"
    ]
  },
  "fluent_community/space_groups_api_response": {
    "summary": "Filters the grouped space tree that the admin space management screen uses.",
    "details": "It returns `groups`, each with its `spaces`, plus `orphaned_spaces` for community and course spaces without a parent group. Community spaces in both lists have been through `formatSpaceData()`. Courses only get their topics attached. The `options_only` request returns a bare `groups` list of IDs and titles and is not filtered.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload: `groups` and `orphaned_spaces`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/all_spaces_api_response"
    ]
  },
  "fluent_community/space_header_links": {
    "summary": "Filters the tabs that exist in the top menu of a space.",
    "details": "`SpaceMenuService::getRuntimeItems()` applies it. `BaseSpace::formatSpaceData()` calls that method, so the filter runs once per space in every payload that formats spaces, the app-vars bootstrap included. The space menu manager calls it too. The defaults are Posts, and Members when the viewer may see members. Pro adds the media gallery at priority 0, the document library at priority 1 and space pages at priority 5. Core then merges the result with the space's stored menu (`settings.primary_menu`). The filter decides which tabs exist and where they route. The stored menu decides order, label, icon, enabled state and visibility. A tab not in the stored menu goes at the end. Core keeps only the first entry for each slug. Each entry has a `title` and a `route` array that names a Vue route. A tab that points at an unregistered route fails to navigate, with no error.",
    "params": [
      {
        "name": "headerLinks",
        "type": "array",
        "desc": "Ordered list of tabs, each with `title` and a `route` array."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\BaseSpace",
        "desc": "The space being formatted; its permissions are already resolved."
      }
    ],
    "returns": "`array`: the list of tabs."
  },
  "fluent_community/space_media/api_response": {
    "summary": "Filters the media gallery API response.",
    "details": "The payload always has `items`, `has_more` and `cursor`. `has_audio` is there only on the first page (no cursor), because the gallery decides once whether to show the audio tab. The filter runs after `fluent_community/space_media/viewed`.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "Response payload: `items`, `has_more`, `cursor`, and `has_audio` on the first page."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space whose gallery was listed."
      },
      {
        "name": "type",
        "type": "string",
        "desc": "One of `photos`, `videos`, `audios`."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/space_media/query",
      "fluent_community/space_media/viewed"
    ]
  },
  "fluent_community/space_media/query": {
    "summary": "Filters the media gallery query before it is paged.",
    "details": "The query covers active media on published posts in the space. The type filter is already applied: `photos` means image types. `videos` and `audios` both mean `fluent_player` media, split by an audio marker in the settings. The cursor and the page size are applied after this filter. Use this hook to add conditions or eager loads. Return a query builder, or the endpoint fails.",
    "params": [
      {
        "name": "query",
        "type": "\\FluentCommunity\\Framework\\Database\\Orm\\Builder",
        "desc": "The `Media` query for this space and tab."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space whose gallery is listed."
      },
      {
        "name": "type",
        "type": "string",
        "desc": "One of `photos`, `videos`, `audios`."
      }
    ],
    "returns": "The query builder.",
    "related": [
      "fluent_community/space_media/api_response"
    ]
  },
  "fluent_community/space_media/transform_item": {
    "summary": "Filters one media item as the gallery shapes it for the API.",
    "details": "It runs once per row on every page of the gallery. Keep callbacks cheap and avoid queries per item. The post and its author's profile are already eager-loaded on the model. The `kind` key is the gallery's own type (`image`, `video` or `audio`), not the raw MIME type. The raw type is in `media_type`. The gallery lists only media from published posts in the space, so `feed` is set in practice. The code still allows `null` there.",
    "params": [
      {
        "name": "item",
        "type": "array",
        "desc": "The item payload: `id`, `url`, `media_type`, `kind`, `settings`, `created_at`, `feed`."
      },
      {
        "name": "media",
        "type": "\\FluentCommunity\\App\\Models\\Media",
        "desc": "The media row behind it."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space whose gallery is listed."
      }
    ],
    "returns": "The item payload array.",
    "related": [
      "fluent_community/space_media/query",
      "fluent_community/space_media/api_response"
    ]
  },
  "fluent_community/space_media/viewed": {
    "summary": "Fires when a member loads a page of a space media gallery.",
    "details": "It fires once per request, including each paged scroll. Treat it as a page-view signal, not a first-visit signal. It runs only after the `can_view_media` permission check has passed.",
    "params": [
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space whose gallery was viewed."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The viewer, or null for a guest on a public space."
      },
      {
        "name": "type",
        "type": "string",
        "desc": "The tab viewed: `photos`, `videos` or `audios`."
      }
    ],
    "related": [
      "fluent_community/space_media/api_response"
    ]
  },
  "fluent_community/space_media_title_label": {
    "summary": "Sets the \"Media\" label in a space's header menu.",
    "details": "Core reaches it only for spaces where the viewer's permissions include `can_view_media`. That needs Pro, the media gallery turned on for the space, and an access setting that lets the viewer in. It renames the menu entry only. The route name and the API path do not change. The media entry is added at priority 0, before the documents entry at priority 1.",
    "params": [
      {
        "name": "label",
        "type": "string",
        "desc": "Menu label. \"Media\" by default."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\BaseSpace",
        "desc": "The space that the header is built for."
      }
    ],
    "returns": "The menu label string.",
    "related": [
      "fluent_community/space_document_title_label"
    ]
  },
  "fluent_community/space_members_api_response": {
    "summary": "Filters the member listing for one space.",
    "details": "There are two call sites with the same payload shape but different contents. A request with `status=pending` returns pending join requests, but only for a viewer with `can_add_member`. The default path returns active members. Both carry `pending_count`, which stays 0 for viewers who cannot add members. The rows are `SpaceUserPivot` models with `xprofile` eager-loaded, not profiles. The paginator is also the second argument, and the request data is the third.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload: the `members` paginator and `pending_count`."
      },
      {
        "name": "members",
        "type": "mixed",
        "desc": "The paginated membership rows, also present inside the payload."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/space_non_members_api_response",
      "fluent_community/members_api_response"
    ]
  },
  "fluent_community/space_non_members_api_response": {
    "summary": "Filters the list of site users who are not yet in a given space.",
    "details": "This list backs the admin add-member picker. It has two caps. An inner query takes at most 100 candidate IDs, and the outer query then paginates at 100. So it is a search-as-you-type source, not a complete directory. A call without a search returns an arbitrary 100 users. On multisite, the query keeps only users with capabilities on the current blog. A viewer without `list_users` sees only users with an active profile, and gets no email addresses. The rows are `User` models, not profiles.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload with a paginated `users` block."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters, including `search`."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/space_members_api_response"
    ]
  },
  "fluent_community/spaces_api_response": {
    "summary": "Filters two space list responses: the member's own spaces and the spaces directory.",
    "details": "The two call sites return different data. The membership list returns only `spaces`: the community spaces where the member is active, sorted by title. The directory (`discover`) returns a paged `spaces` block plus `execution_time`. It lists public and private spaces and the secret spaces the member belongs to; moderators see all spaces. With `type=joined` it lists only the member's spaces. It also sets the member count to zero where a space hides it from the viewer. `fluent_community/all_spaces_api_response` filters a third endpoint.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload with `spaces`, and `execution_time` from the directory."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/all_spaces_api_response",
      "fluent_community/space_api_response"
    ]
  },
  "fluent_community/storage_settings_response": {
    "summary": "Filters the payload of the media storage settings screen.",
    "details": "On a free install, core sets `config` to `['driver' => 'local']` without reading anything. The matching save endpoint refuses every request. So if you add driver options here, the form cannot be saved. With Pro active, the config comes from the cloud storage module. Pro also adds its `s3_locations` map through this same filter. Saving is also blocked when the `FLUENT_COMMUNITY_CLOUD_STORAGE` constant is defined and truthy.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "`config`, plus `s3_locations` when Pro is active."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request payload."
      }
    ],
    "returns": "`array`: the response body."
  },
  "fluent_community/suggested_colors": {
    "summary": "Filters the swatches offered in the portal colour customiser.",
    "details": "The defaults come from the active theme's `editor-color-palette` support. Core replaces a CSS variable with its six-digit hex fallback. It drops a variable that has no hex fallback. Other values pass through as is. When the theme declares no palette, core uses a fixed list of eleven colours. The list is only a convenience. The customiser still accepts any colour, so removing entries restricts nothing. It reaches the front end as `portal_vars.suggestedColors`.",
    "params": [
      {
        "name": "colors",
        "type": "array",
        "desc": "A flat list of colour strings, normally six-digit hex."
      }
    ],
    "returns": "`array`: a flat, non-associative list.",
    "related": [
      "fluent_community/color_config_api_response"
    ]
  },
  "fluent_community/super_admin_capability": {
    "summary": "Filters the WordPress capability that marks a FluentCommunity super admin.",
    "details": "The default is `manage_options`, and the plugin checks it with `user_can()`. If you return an empty or falsy value, `Helper::isSuperAdmin()` returns `false` for everyone. This turns off the super-admin override across the plugin, and it is the supported way to do so. This capability is separate from the community `admin` role. The plugin stores that role per member and does not derive it from WordPress capabilities.",
    "params": [
      {
        "name": "capability",
        "type": "string",
        "desc": "The capability to test. `manage_options` by default."
      }
    ],
    "returns": "`string`. A WordPress capability name, or a falsy value to turn off the super-admin check.",
    "related": [
      "fluent_community/user/permissions"
    ]
  },
  "fluent_community/support_attachment_types": {
    "summary": "Sets the MIME types that FluentCommunity's image uploads accept.",
    "details": "Three call sites apply it, and their defaults differ. `FeedsController::handleMediaUpload()` includes `image/heic`. `UploadHelper::processUpload()` does not, but nothing calls that method in either plugin. The MCP image upload keeps only the types that are also in its own list: JPEG, PNG, GIF and WebP. So you can narrow MCP uploads here but not widen them. A callback that rebuilds the array, instead of adding to it, changes behaviour on one path without warning. The upload endpoint also takes the WebP-convertible extensions from this list. Adding a non-image type therefore does more than change validation.",
    "params": [
      {
        "name": "mimeTypes",
        "type": "array",
        "desc": "Accepted MIME type strings. Image types only by default."
      }
    ],
    "returns": "`array`. MIME type strings. Core joins them into the validator's `mimetypes` rule, so return a flat list.",
    "related": [
      "fluent_community/media_upload_data"
    ]
  },
  "fluent_community/support_audio_types": {
    "summary": "Filters the audio MIME types that the FluentPlayer upload endpoint accepts.",
    "details": "The filter runs only when audio uploads are on in the FluentPlayer settings. With `enable_audio` off, the allowed list is empty and the filter never runs. So a callback cannot turn on audio uploads by itself. The defaults cover MP3, WAV, MP4 audio, AAC, Ogg and FLAC.",
    "params": [
      {
        "name": "audioTypes",
        "type": "array",
        "desc": "MIME type strings."
      }
    ],
    "returns": "`array`: a flat list of MIME types.",
    "related": [
      "fluent_community/support_video_types",
      "fluent_community/fluent_player/max_audios_per_post"
    ]
  },
  "fluent_community/support_video_types": {
    "summary": "Filters the video MIME types that the FluentPlayer upload endpoint accepts.",
    "details": "The default is MP4, WebM and QuickTime. The endpoint removes duplicates and joins the list into the validator's `mimetypes` rule. This is a server-side check only. The portal's upload control has its own fixed list of file extensions, so a new type here does not change what the file picker offers. Adding a type does not make WordPress accept the extension elsewhere. The browser must also be able to play it.",
    "params": [
      {
        "name": "videoTypes",
        "type": "array",
        "desc": "MIME type strings."
      }
    ],
    "returns": "`array`: a flat list of MIME types.",
    "related": [
      "fluent_community/support_audio_types",
      "fluent_community/video_upload_max_file_size"
    ]
  },
  "fluent_community/survey_config_response": {
    "summary": "Filters the survey configuration returned to the voter after a vote.",
    "details": "It changes the response only. Unlike `fluent_community/feed/updated_survey_config`, nothing here is stored. It runs after the reload that sets `voted = true` on each option the current voter chose. So it is the right place to change what a voter sees without changing the stored counts. It runs only on the vote endpoint. A survey shown in a normal feed fetch does not pass through it.",
    "params": [
      {
        "name": "surveyConfig",
        "type": "array",
        "desc": "The survey configuration, with the voter's own `voted` flags set."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The survey post."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID of the voter."
      }
    ],
    "returns": "The survey configuration array, returned under a `survey_config` key.",
    "related": [
      "fluent_community/feed/updated_survey_config"
    ]
  },
  "fluent_community/survey_voters_api_response": {
    "summary": "Filters the list of members who voted for one survey option.",
    "details": "The option is identified by its slug, which the reaction's `object_type` column stores. The list holds at most 100 voters with no paging. Voters with no profile row are left out. The controller checks access against the parent post, not the survey. So anyone who can read the post can list its voters.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload with a `voters` collection."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/reactions_api_response"
    ]
  },
  "fluent_community/template_footer": {
    "summary": "Prints at the end of `<body>` in the WordPress theme frame templates, after `wp_footer()`.",
    "details": "Core renders the mobile bottom menu here. The Gutenberg community block also fires it, but indirectly: the block adds the call to `wp_footer` at priority 99. So the order against other footer output differs between the block and the frame templates.",
    "related": [
      "fluent_community/template_header",
      "fluent_community/portal_footer"
    ]
  },
  "fluent_community/template_header": {
    "summary": "Prints inside `<head>` of the WordPress theme frame templates, after `wp_head()`.",
    "details": "It applies to the `fluent-community-frame.php` and `fluent-community-frame-full.php` page templates. Those are the theme-integrated portal, not the standalone SPA page. The Gutenberg community block also fires it, from a `wp_head` callback at the default priority. Pro registers PWA meta tags and custom CSS on this hook and on `fluent_community/portal_head`. Use both hooks for head output that must appear on every portal variant.",
    "related": [
      "fluent_community/portal_head",
      "fluent_community/template_footer"
    ]
  },
  "fluent_community/template_slug": {
    "summary": "Filters the page template slug that decides whether a WordPress page renders the community frame.",
    "details": "`TemplateLoader::maybeIncludeTemplate()` applies it to the value from `get_page_template_slug()`. Core then compares the result with `fluent-community-frame.php` and `fluent-community-frame-full.php`. Return one of those two names to put any page in the frame. Any other value goes to the theme. Block themes never reach this filter; they use a separate branch keyed on `wp-custom-template-community-template`. The filter also runs only when a global `$post` is set.",
    "params": [
      {
        "name": "templateSlug",
        "type": "string",
        "desc": "The page's assigned template slug, often empty."
      }
    ],
    "returns": "`string`: a template file name. Only the two frame templates have any effect.",
    "related": [
      "fluent_community/is_supported_theme",
      "fluent_community/theme_content"
    ]
  },
  "fluent_community/terms_policy_url": {
    "summary": "Filters the URL that the signup form's terms checkbox links to.",
    "details": "The default is `get_privacy_policy_url()`, which is empty until the site sets a privacy page. When the URL is empty, the checkbox label is plain text without a link. Core escapes the URL into an `<a target=\"_blank\" rel=\"noopener\">` link. When the administrator saves a terms field in the auth settings, that field replaces the generated label. This URL then has no effect.",
    "params": [
      {
        "name": "policyUrl",
        "type": "string",
        "desc": "The terms or privacy policy URL. `get_privacy_policy_url()` by default."
      }
    ],
    "returns": "`string`. A URL, or an empty string for a label without a link.",
    "related": [
      "fluent_community/auth/signup_fields"
    ]
  },
  "fluent_community/theme_body_atts": {
    "summary": "Prints extra attributes into the `<body>` tag of the theme frame templates.",
    "details": "Your output goes as is into the opening tag, right after `body_class()`. So print `key=\"value\"` pairs and escape them yourself. A return value does nothing. Core uses it for Blocksy support, based on the theme name passed in.",
    "params": [
      {
        "name": "themeName",
        "type": "string",
        "desc": "The active theme's directory slug, from `get_option('template')`."
      }
    ],
    "related": [
      "fluent_community/theme_content"
    ]
  },
  "fluent_community/theme_content": {
    "summary": "Renders the WordPress page content area inside the community frame layout.",
    "details": "Core attaches `TemplateLoader::renderWpContent()` at priority 10. So callbacks you add at a later priority print after the theme content. To take over the region, remove the default first. The FluentCart checkout integration does this with `remove_all_actions('fluent_community/theme_content', 10)`.",
    "params": [
      {
        "name": "themeName",
        "type": "string",
        "desc": "The active theme's directory slug."
      },
      {
        "name": "layout",
        "type": "string",
        "desc": "`default` for the standard frame, `full` for the full-width frame template."
      }
    ],
    "related": [
      "fluent_community/theme_body_atts"
    ]
  },
  "fluent_community/top_menu_right_items": {
    "summary": "Renders the right-hand group of the portal header: search, notifications and the account menu.",
    "details": "Core attaches `PortalHandler::renderTopMenuRightItems()` at the default priority. So a callback you add prints beside the default block and does not replace it. To take over the region, remove the core action. To add items inside the default list, use the smaller hooks `fluent_community/before_header_right_menu_items` and `fluent_community/after_header_right_menu_items`.",
    "params": [
      {
        "name": "context",
        "type": "string",
        "desc": "Render context: `headless`, `wp`, or `block_editor`. In the `headless` context core skips the server-rendered notification bell, because the SPA draws its own."
      }
    ],
    "related": [
      "fluent_community/before_header_right_menu_items",
      "fluent_community/after_header_right_menu_items"
    ]
  },
  "fluent_community/track_activity": {
    "summary": "Fires with no arguments when the current user does something that should refresh their last-seen timestamp.",
    "details": "It fires after a post or comment activity row is written, and on every portal ticker poll. It carries no payload. The handler finds the current profile itself. It debounces the write, so `last_activity` changes at most once every five minutes by default (see `fluent_community/track_activity_throttle_seconds`). Do not use it as a content event; use the specific content hooks for that.",
    "related": [
      "fluent_community/feed/created",
      "fluent_community/comment_added"
    ]
  },
  "fluent_community/track_activity_throttle_seconds": {
    "summary": "Filters how many seconds must pass before a member's last-seen timestamp is written again.",
    "details": "The default is 300. The portal ticker polls every 45 to 75 seconds per session. Without this debounce, every poll would write to the profile. Lowering the value adds a lot of database load on a busy community. Return 0 to turn the debounce off. The value also sets how stale `last_activity` can be, and that moves the cut-off for unread posts.",
    "params": [
      {
        "name": "throttleSeconds",
        "type": "int",
        "desc": "Minimum seconds between `last_activity` writes. 300 by default."
      }
    ],
    "returns": "`int`: seconds.",
    "related": [
      "fluent_community/track_activity",
      "fluent_community/last_activity_date_for_unread_feeds"
    ]
  },
  "fluent_community/unread_notifications_api_response": {
    "summary": "Filters the unread notification response that the header dropdown uses.",
    "details": "This is a separate endpoint from the paged list. It returns at most 50 unread notifications, without paging. Its `unread_count` comes from a separate query, so it can be higher than the number of items returned. The type filter from the request applies to the list, not to the count.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload: the `notifications` list and `unread_count`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters, including `notification_type`."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/notifications_api_response"
    ]
  },
  "fluent_community/update_auth_settings": {
    "summary": "Filters the portal authentication settings just before they are saved.",
    "details": "Pro fires it in `ProAdminController::saveAuthSettings()`. It runs after `AuthenticationService::formatAuthSettings()` has normalised the payload. The plugin then writes the result to the option and to the week-long cache. The login and signup form field lists are added to the response after this filter, so a callback cannot see them.",
    "params": [
      {
        "name": "settings",
        "type": "array",
        "desc": "The formatted auth settings."
      }
    ],
    "returns": "The settings array to save."
  },
  "fluent_community/update_course_welcome_banner_settings": {
    "summary": "Filters course welcome banner settings on save, just before they are stored.",
    "details": "It runs after the settings are sanitized. It also runs after each view's Markdown `description` has been rendered into `description_rendered`. A callback that rewrites `description` here must render `description_rendered` itself.",
    "params": [
      {
        "name": "settings",
        "type": "array",
        "desc": "Sanitized banner settings keyed by view."
      },
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course."
      }
    ],
    "returns": "The settings array to store.",
    "related": [
      "fluent_community/course/welcome_banner_updated"
    ]
  },
  "fluent_community/update_lockscreen_settings": {
    "summary": "Filters lock screen settings just before they are saved to a space or a course.",
    "details": "Pro applies it at two endpoints: PUT /spaces/{spaceSlug}/lockscreens and PUT /admin/courses/{course_id}/lockscreens. The second argument is therefore a Space on one path and a Course on the other. Check the model type if the two need different handling. It runs after `LockscreenService::formatLockscreenFields()`.",
    "params": [
      {
        "name": "settings",
        "type": "array",
        "desc": "The formatted lock screen fields."
      },
      {
        "name": "target",
        "type": "\\FluentCommunity\\App\\Models\\BaseSpace",
        "desc": "The Space or Course that the lock screen belongs to."
      }
    ],
    "returns": "The lock screen settings array to save."
  },
  "fluent_community/update_profile_data": {
    "summary": "Filters the profile attributes about to be saved from the profile edit form.",
    "details": "The filter runs early. The payload holds only `first_name`, `last_name`, `short_description` and `website`. It runs before the handler resolves the moderator-only fields, the username change and the display name. After the filter, the handler overwrites `display_name`, `short_description` and `meta` from the request, so setting them here has no effect. Other keys you add reach `$xProfile->fill()`, so only fillable columns such as `custom_fields` are saved. Pro uses this filter for custom profile fields and user moderation flags.",
    "params": [
      {
        "name": "updateData",
        "type": "array",
        "desc": "The attributes to save: `first_name`, `last_name`, `short_description`, `website`."
      },
      {
        "name": "data",
        "type": "array",
        "desc": "The full submitted form data, including `headline` and `social_links`."
      },
      {
        "name": "xProfile",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The profile being edited."
      },
      {
        "name": "currentUser",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The acting user, who may be a moderator editing someone else. Optional: some Pro callbacks register for three arguments."
      }
    ],
    "returns": "`array`: the attribute map.",
    "related": [
      "fluent_community/profile_view_data"
    ]
  },
  "fluent_community/update_profile_link_providers": {
    "summary": "Fires with the social link providers that an administrator has enabled.",
    "details": "The free plugin does not save this setting itself. The endpoint checks the submitted keys against the known providers, fires the hook and returns a success message. Pro saves the `enabled_profile_link_keys` option from a callback. Without Pro, the setting seems to save but has no effect. The payload is a list of provider keys, not a map. The keys that pass the check keep their original array indexes.",
    "params": [
      {
        "name": "config",
        "type": "array",
        "desc": "The enabled provider keys, filtered against the registered providers."
      }
    ],
    "related": [
      "fluent_community/social_link_providers",
      "fluent_community/profile_link_providers_api_response"
    ]
  },
  "fluent_community/update_welcome_banner_settings": {
    "summary": "Filters the welcome-banner settings before they are stored.",
    "details": "It runs after sanitizing. For each enabled banner, it also runs after the Markdown description is rendered into `description_rendered`. So if you change a `description` here, render its HTML copy yourself. The controller writes what you return to the `welcome_banner_settings` option and caches it for a week. It also sends it back in the response. The filter takes one argument; there is no request payload.",
    "params": [
      {
        "name": "settings",
        "type": "array",
        "desc": "The sanitized settings, keyed `login` and `logout`."
      }
    ],
    "returns": "The settings array, written as it is to the option.",
    "related": [
      "fluent_community/get_welcome_banner_settings"
    ]
  },
  "fluent_community/upload_folder_name": {
    "summary": "Sets the folder, under the WordPress uploads base directory, that FluentCommunity writes media into.",
    "details": "The default is the `FLUENT_COMMUNITY_UPLOAD_DIR` constant, `fluent-community` unless a site defines it. Core applies the filter in two places that must agree: the folder lookup and the upload folder override. So filter it every time, not for one code path. When core creates the folder, it writes a hardening `.htaccess` and an `index.php` into it. A folder that already exists gets the `index.php`, but not the `.htaccess`. Pro's document library adds `/space_documents` to the name for document uploads. It does not remove its filter, so the change lasts for the rest of that request.",
    "params": [
      {
        "name": "folderName",
        "type": "string",
        "desc": "The folder name under the uploads base directory, without a leading slash."
      }
    ],
    "returns": "`string`. The folder name. Core does not move existing media, so a change leaves earlier uploads at the old path."
  },
  "fluent_community/use_editor_block": {
    "summary": "Filters whether core registers the Gutenberg community block module.",
    "details": "Core reads it once while it boots its modules. So filter it from a plugin or a must-use plugin, not from a theme. Return `false`, and core skips `Modules\\Gutenberg\\EditorBlock`. The community block then disappears from the block inserter, and the block-based portal embed stops working. It does not affect the lesson block editor, which core sets up separately.",
    "params": [
      {
        "name": "useEditorBlock",
        "type": "bool",
        "desc": "Whether to register the Gutenberg block module. `true` by default."
      }
    ],
    "returns": "`bool`: core checks it for truthiness at boot time.",
    "related": [
      "fluent_community/block_editor_settings"
    ]
  },
  "fluent_community/user/password_changed": {
    "summary": "Fires after a member changes their own password in the portal profile settings.",
    "details": "Only this self-service change fires it. A password reset through WordPress or an edit by an administrator does not. `wp_set_password()` has already destroyed every session. The controller has then issued a new auth cookie for the current session, so the user stays signed in. New REST and AJAX nonces are created right after the hook. Only the user ID is passed.",
    "params": [
      {
        "name": "userId",
        "type": "int",
        "desc": "WordPress user ID whose password changed."
      }
    ]
  },
  "fluent_community/user/permissions": {
    "summary": "Filters the permission map that comes from a user's community roles.",
    "details": "`User::getRolePermissions()` applies it at both of its return points. A user with no community role takes the early return. That user gets only `['read' => true]` and an empty `$roles` array, so your callback must handle a map without the usual keys. The plugin caches the result per user for the request. The Vue app receives it as `appVars.permissions`, so anything you add here is visible to the front end.",
    "params": [
      {
        "name": "permissions",
        "type": "array",
        "desc": "Permission keys mapped to booleans, for example `community_admin`, `delete_any_feed`, `course_creator`."
      },
      {
        "name": "roles",
        "type": "array",
        "desc": "The user's community role slugs. Empty for a user with no community role."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The user that the permissions belong to."
      }
    ],
    "returns": "`array`, the permission map. Keep the existing keys unless you want to revoke them, because several controllers read them directly.",
    "related": [
      "fluent_community/super_admin_capability"
    ]
  },
  "fluent_community/user/space/permissions": {
    "summary": "Filters the permission map a user holds inside one space.",
    "details": "This is separate from the site-wide `fluent_community/user/permissions`. The plugin builds it per space and per role, and the space endpoints return it as the space's `permissions`. Four different maps reach the filter. A non-member and a pending member get a short read-only set. A `member` or `student` gets the posting, commenting and viewing keys. A space `admin` or `moderator` gets the full set, with `community_admin`, the `*_any_feed` and `*_any_comment` keys and the add and remove member flags. Check that a key exists before you rely on it. The plugin adds `is_member` just before the filter, and it is the reliable way to tell members from non-members. Several controllers read these keys directly for authorisation. If you remove a key, the user is denied access, not just shown fewer controls. Guests do not reach this filter.",
    "params": [
      {
        "name": "permissions",
        "type": "array",
        "desc": "Permission keys mapped to booleans for this space."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\BaseSpace",
        "desc": "The space that the permissions apply to."
      },
      {
        "name": "role",
        "type": "string",
        "desc": "The user's role in the space: `admin`, `moderator`, `member`, `student`, `pending`, or empty for a non-member."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The user that the permissions belong to."
      }
    ],
    "returns": "`array`, the permission map.",
    "related": [
      "fluent_community/user/permissions"
    ]
  },
  "fluent_community/user_level_upgraded": {
    "summary": "Fires when a member's point total moves them into a higher leaderboard level.",
    "details": "It fires only on a real level change, not on every point change. The handler first checks that the new total is above the old level's `max_points`. It then checks that the level slug is different. It listens to `fluent_community/user_points_updated`. So it can fire from any point recalculation, such as the hourly renewal or the daily sync job, not only from live activity. It works in one direction only; there is no downgrade action. It needs the `leader_board_module` feature. FluentCRM automations use it as a trigger.",
    "params": [
      {
        "name": "xprofile",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The member who levelled up, with the new `total_points` already saved."
      },
      {
        "name": "newLevel",
        "type": "array",
        "desc": "The new level: `title`, `tagline`, `slug`, `level`, `min_points`, `max_points`."
      },
      {
        "name": "oldLevel",
        "type": "array",
        "desc": "The previous level, same shape."
      }
    ],
    "related": [
      "fluent_community/leaderboard_api_response"
    ]
  },
  "fluent_community/user_points_updated": {
    "summary": "Fires after a member's total leaderboard points are recalculated to a different value.",
    "details": "There are three call sites. `LeaderBoardHelper::maybeRenewPoints()` caches the result for an hour per user. It fires there at most once an hour per member, on any change up or down. The leaderboard listing and the WP-CLI command `recalculate_user_points` fire it only when the new total is higher than the stored one. The profile is already saved with the new total. `$oldPoints` is the only way to see the change. Pro's leaderboard listens here to detect level changes.",
    "params": [
      {
        "name": "xprofile",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The member profile, already saved with the new total."
      },
      {
        "name": "oldPoints",
        "type": "int",
        "desc": "The point total before the recalculation."
      }
    ]
  },
  "fluent_community/verified_email_senders": {
    "summary": "Sets the sender addresses offered when you configure community emails.",
    "details": "Core fills the list from the sender mappings in FluentSMTP. The list is empty when FluentSMTP is not active. It is a flat list of email addresses, sent to the admin screen as `verified_email_senders`. It only fills the options in the form. Nothing checks it when an email is sent.",
    "params": [
      {
        "name": "verifiedSenders",
        "type": "array",
        "desc": "Email address strings."
      }
    ],
    "returns": "`array`. A flat list of email addresses."
  },
  "fluent_community/video_upload_max_file_size": {
    "summary": "Filters the size limit for FluentPlayer media uploads, in the unit that the companion filter sets.",
    "details": "The default is 300. The endpoint reads it together with `fluent_community/video_upload_max_file_unit`. With the default `MB` unit, it multiplies the value by 1024 to get the kilobytes the validator expects. With `GB`, it multiplies by 1024 twice. With any other unit, it leaves the number as it is, so the validator reads it as kilobytes. This is only the plugin's own limit. PHP's `upload_max_filesize` and the web server still apply, and the endpoint checks for those separately.",
    "params": [
      {
        "name": "maxFileSize",
        "type": "int",
        "desc": "The numeric limit. 300 by default."
      }
    ],
    "returns": "`int`: a number in the configured unit. It also appears unchanged in the error message.",
    "related": [
      "fluent_community/video_upload_max_file_unit"
    ]
  },
  "fluent_community/video_upload_max_file_unit": {
    "summary": "Filters the unit of the FluentPlayer upload size limit.",
    "details": "The endpoint compares it with `MB` and `GB`, ignoring case. With any other value, the endpoint uses the size as kilobytes, unchanged. Compared with `MB`, that shrinks the limit by a factor of 1024, with no warning. The \"file size must be less than\" error message also shows the string, so return something readable.",
    "params": [
      {
        "name": "maxFileUnit",
        "type": "string",
        "desc": "`MB` by default. `GB` is also recognised."
      }
    ],
    "returns": "`string`: a unit label. The endpoint treats an unknown value as kilobytes.",
    "related": [
      "fluent_community/video_upload_max_file_size"
    ]
  },
  "fluent_community/welcome_banner_api_response": {
    "summary": "Filters the welcome-banner payload that the portal fetches at runtime.",
    "details": "The session chooses the banner, not the request. A logged-in visitor gets the `login` banner and a guest gets the `logout` banner. `welcome_banner` is `null` when that banner is disabled. The value has already been through `fluent_community/welcome_banner_for_logged_in` or `..._for_guests`.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "Response payload with a `welcome_banner` key, which can be `null`."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The full request parameters."
      }
    ],
    "returns": "The response payload array.",
    "related": [
      "fluent_community/welcome_banner_for_logged_in",
      "fluent_community/welcome_banner_for_guests"
    ]
  },
  "fluent_community/welcome_banner_for_guests": {
    "summary": "Filters the welcome banner shown to logged-out visitors.",
    "details": "It runs only when the `logout` banner is enabled. A disabled banner returns `null` before the filter runs, so you cannot use it to add a banner where none is set up. The raw Markdown `description` is already removed; the rendered HTML is in `description_rendered`. When the banner does not use a custom URL, the save step has already set the button link to the portal auth URL.",
    "params": [
      {
        "name": "welcomeBanner",
        "type": "array",
        "desc": "The guest banner: `enabled`, `description_rendered`, `mediaType`, `bannerImage`, `bannerVideo`, `buttonLabel`, `buttonLink`."
      }
    ],
    "returns": "The banner array.",
    "related": [
      "fluent_community/welcome_banner_for_logged_in"
    ]
  },
  "fluent_community/welcome_banner_for_logged_in": {
    "summary": "Filters the welcome banner shown to signed-in members.",
    "details": "It is the `login` partner of the guest filter, with the same limits. It does not run when the banner is disabled. The raw `description` is removed, and `description_rendered` holds the HTML. There is one banner for the whole site, with no version per space or per member. Add your own conditions if you need one.",
    "params": [
      {
        "name": "welcomeBanner",
        "type": "array",
        "desc": "The member banner: `enabled`, `description_rendered`, `mediaType`, `allowClose`, `bannerImage`, `bannerVideo`, `ctaButtons`."
      }
    ],
    "returns": "The banner array.",
    "related": [
      "fluent_community/welcome_banner_for_guests"
    ]
  },
  "fluent_community/will_render_default_sidebar_items": {
    "summary": "Filters whether the sidebar renders its built-in navigation at all.",
    "details": "Return `false`, and core prints `#fcom_sidebar_wrap` empty. It skips the home links, space groups, custom link groups and the \"# Manage\" block. The wrapper and the hooks around it still run. So you get a clean container to fill from `fluent_community/before_sidebar_wrap` or `fluent_community/after_sidebar_wrap`. Core turns it off on the portal settings routes.",
    "params": [
      {
        "name": "willRender",
        "type": "bool",
        "desc": "Whether to draw the default sidebar contents. `true` by default."
      }
    ],
    "returns": "`bool`: the template checks it for truthiness.",
    "related": [
      "fluent_community/sidebar_menu_groups_config",
      "fluent_community/before_sidebar_wrap"
    ]
  },
  "fluent_community/wppayform__defaults": {
    "summary": "Filters the default settings of the Paymattic (WPPayForm) community integration on a form.",
    "details": "These are the starting values shown when an admin first sets up the integration for a form. They cover the spaces and courses to enrol in, auto-login, the welcome email and the conditional-logic block. They also cover the payment trigger and the removal triggers for subscription cancellation and refund. Pro registers the integration only when Paymattic is active. The filter does not change a form whose integration settings are already saved.",
    "params": [
      {
        "name": "fields",
        "type": "array",
        "desc": "The default integration settings."
      },
      {
        "name": "formId",
        "type": "int",
        "desc": "The Paymattic form ID."
      }
    ],
    "returns": "The default settings array."
  },
  "fluent_community/xprofile/badge": {
    "summary": "Filters the badge object exposed as `XProfile::$badge`.",
    "details": "It backs a model accessor that is in `$appends`. So it runs every time `$xprofile->badge` is read, which includes once per profile in any serialized member list. No callback in core or Pro uses it, and the default is null. It is an extension point with no implementation yet. The shipped Pro badge feature does not use it. Pro stores those badges per profile in xprofile meta under `badge_slug`. It sends them to the portal separately through the `user_badges` portal var.",
    "params": [
      {
        "name": "badge",
        "type": "mixed",
        "desc": "Null by default."
      },
      {
        "name": "xprofile",
        "type": "\\FluentCommunity\\App\\Models\\XProfile",
        "desc": "The profile whose badge is being resolved."
      }
    ],
    "returns": "The badge value to expose on the profile, or null for none. Keep the callback cheap, because it runs once per profile on every render."
  },
  "fluent_community/xprofile_public_fields": {
    "summary": "Filters the profile columns selected when a member is embedded in another response.",
    "details": "The list is the `select()` list for the `xprofile` relation in posts, comments, reactions, member listings and notifications. Every entry must be a real column on `fcom_xprofile`, or the query fails. The default set already depends on the privacy settings. `created_at` and `short_description` are added when profiles are viewable. `last_activity` is added when last-seen display is on. A column you add here is exposed everywhere at once.",
    "params": [
      {
        "name": "fields",
        "type": "array",
        "desc": "Column names on `fcom_xprofile`."
      }
    ],
    "returns": "`array`: a flat list of column names. A column that does not exist causes an SQL error; the query does not ignore it.",
    "related": [
      "fluent_community/profile_view_data"
    ]
  },
  "fluent_community/{scope}_color": {
    "summary": "Dynamic filter for one resolved colour from the active colour scheme.",
    "details": "The shipped code uses two scopes. `theme` resolves the primary button colour. It becomes the `<meta name=\"theme-color\">` value and the accent and link colour of the emails. `theme_button_text` is the primary button text colour, which the emails use for button text. `Utility::getThemeColor()` treats any other scope as a direct key into the light skin's body selectors. Core stores the value in a static variable per scope. So the filter runs at most once per scope per request, and later callbacks may never run. Core reads only the light scheme; this hook has no dark variant.",
    "params": [
      {
        "name": "color",
        "type": "string",
        "desc": "The resolved colour, or the scope's default if the skin does not define it."
      }
    ],
    "returns": "`string`: a CSS colour value. Core escapes it as an attribute where it prints it.",
    "related": [
      "fluent_community/color_schmea_config",
      "fluent_community/suggested_colors"
    ]
  },
  "fluent_community_daily_jobs": {
    "page": "settings",
    "summary": "Action Scheduler task that runs once every 24 hours for the plugin's daily maintenance.",
    "details": "Core schedules it on activation, in the `fluent-community` Action Scheduler group. When a site administrator loads the portal, core schedules it again if it is missing. Core uses it to fire `fluent_community/remove_old_notifications` and to delete Action Scheduler logs older than seven days. At priority 20, the Insights tracker purges expired activity and resumes an unfinished backfill. Pro's leaderboard uses it to sync points again. It takes no arguments and runs in a queue-runner request, so no current user is available.",
    "related": [
      "fluent_community_scheduled_hour_jobs"
    ]
  },
  "fluent_community_scheduled_hour_jobs": {
    "page": "settings",
    "summary": "Action Scheduler task that runs hourly for the plugin's short-interval maintenance.",
    "details": "Core uses it to check the daily digest schedule again and to fire `fluent_community/maybe_delete_draft_medias`. The cleanup handler also uses it to resume stalled space deletions and member content purges. Like the daily job, core unschedules it on deactivation, and it takes no arguments.",
    "related": [
      "fluent_community_daily_jobs",
      "fluent_community_send_daily_digest"
    ]
  },
  "fluent_community_send_daily_digest": {
    "summary": "Fires when a batch of digest emails is due to be sent.",
    "details": "It does not fire once per day. The scheduled `fluent_community_send_daily_digest_init` action fires it. The core handler sends only on the configured digest day, and only once per day, so the digest is weekly despite the name. It mails 100 members per batch and tracks its position in the `last_digest_sent_user_id` option. When it nears its run-time budget, it schedules this same action again. It can therefore fire many times for one digest run. It takes no arguments.",
    "related": [
      "fluent_community_scheduled_hour_jobs"
    ]
  },
  "fluent_community_send_daily_digest_init": {
    "summary": "Scheduled action that starts a digest run at the configured day and time.",
    "details": "The hook name has no slash. It is a one-shot Action Scheduler entry, not a recurring one. The hourly maintenance job schedules the next run. The job unschedules it when digests are off globally and no member has turned them on. Saving a new digest day or time also unschedules it. Its only job is to fire `fluent_community_send_daily_digest`, where the batching happens, so hook that action for the actual send. It takes no arguments.",
    "related": [
      "fluent_community_send_daily_digest",
      "fluent_community_scheduled_hour_jobs"
    ]
  },
  "fluent_community_sync_user_points": {
    "summary": "Fires as an Action Scheduler task that recalculates leaderboard points for a batch of members.",
    "details": "This hook is Pro only and belongs to the leaderboard module. Its name has no `fluent_community/` prefix. The handler also runs on `fluent_community_daily_jobs` and skips the run when today's sync is already done. It reads up to 100 members per batch and stores its cursor in the `last_leaderboard_synced_user_id` option. It keeps going for about 45 seconds of the request, then queues this action again. So one sync can fire the hook many times. The hook takes no arguments. Each recalculation that changes a member's total fires `fluent_community/user_points_updated`.",
    "related": [
      "fluent_community/user_points_updated",
      "fluent_community_daily_jobs"
    ]
  },
  "fluent_communuty/block_templates_post_types": {
    "summary": "Lists the WordPress post types that can use the FluentCommunity block template.",
    "details": "The template `fluent-community//frame-template` renders WordPress content inside the portal frame. Core offers it for `page` and `post`, and this filter adds or removes a post type. The filter runs only on a block theme, and only where WordPress provides `register_block_template()`.",
    "notes": [
      "The prefix of this hook name is misspelled in the source: `fluent_communuty`, not `fluent_community`. Register your callback against the misspelling. A fix would break every site that already hooks it."
    ]
  },
  "fluent_communuty/add_sitemap_provider": {
    "summary": "Filters whether FluentCommunity Pro registers its WordPress sitemap provider.",
    "details": "Pro applies this name with `apply_filters_deprecated()`. It has been deprecated since 2.8.1 in favour of `fluent_community/add_sitemap_provider`. A callback on it still works, but WordPress reports a deprecation notice. Its result becomes the default value of the new filter. Return false to stop `wp_register_sitemap_provider()` from running. That removes the community entries from the core WordPress sitemap, which helps when an SEO plugin already lists them. It runs on `init`, so attach your callback before that. The prefix is misspelled `fluent_communuty` in the source, so this page uses that name.",
    "params": [
      {
        "name": "shouldRegister",
        "type": "bool",
        "desc": "True by default."
      }
    ],
    "returns": "Boolean: false to skip registering the sitemap provider.",
    "page": "rendering"
  },
  "fluent_community/insights/level": {
    "summary": "Filters how much of Insights an install gets: `basic` (free) or `full` (Pro).",
    "details": "Core returns `basic`. At `basic`, Overview and Courses (when the course module is on) show real cards. Pro returns `full`, which unlocks Engagement, Members, Spaces, Content and Moderation. Any value other than the exact string `full` counts as `basic`. So a boolean or a typo downgrades the install, with no warning. At `basic` the Pro pages are still listed. Locked card stubs fill them, so the UI can show what an upgrade adds.",
    "params": [
      {
        "name": "level",
        "type": "string",
        "desc": "`basic` or `full`. `basic` by default."
      }
    ],
    "returns": "`string`: compared strictly with `full`. Any other value means `basic`.",
    "related": [
      "fluent_community/insights/pages",
      "fluent_community/insights/cards"
    ]
  },
  "fluent_community/insights/pages": {
    "summary": "Filters the Insights pages, before their cards are resolved.",
    "details": "The array is keyed by page slug. Each entry has `title`, `tier` (`free` or `pro`), `order` and an optional `available` flag. Courses and Moderation set `available` from their feature toggles. So a disabled feature hides its page without removing the registration. The registry discards a key that does not match `^[a-z0-9_-]+$`, and an entry with no title. If you add a page, register its cards on `fluent_community/insights/cards` with a matching page key. A page with no cards is not listed.",
    "params": [
      {
        "name": "pages",
        "type": "array",
        "desc": "Page slug => `[title, tier, order, available]`."
      }
    ],
    "returns": "`array`: the page map. Invalid keys and entries without a title are dropped.",
    "related": [
      "fluent_community/insights/cards",
      "fluent_community/insights/level"
    ]
  },
  "fluent_community/insights/cards": {
    "summary": "Registers or removes Insights cards; Pro adds its own cards through this filter too.",
    "details": "Core passes in the Overview cards. On a `basic` install, it also passes locked stubs that stand in for the Pro cards. The Course module and Pro add their own cards through this same filter. Each entry must be a card object that extends `AbstractCard`, and the registry drops anything else. A card declares its own key, page and supported options (compare, export, a space or course scope, sorting). It also declares how to build its payload. The registry indexes cards by key, so a card with an existing key replaces the earlier one. A card on a page that does not exist, or is not available, is dropped.",
    "params": [
      {
        "name": "cards",
        "type": "\\FluentCommunity\\App\\Services\\Insights\\Contracts\\Card[]",
        "desc": "The registered card objects."
      }
    ],
    "returns": "`Card[]`: the cards to register. A later key wins over an earlier one.",
    "related": [
      "fluent_community/insights/pages",
      "fluent_community/insights/card_payload"
    ]
  },
  "fluent_community/insights/card_payload": {
    "summary": "Filters one card's response as the last step, after the card is computed and cached.",
    "details": "It runs on every card payload, including one served from the cache. `meta.cached` is already set when it runs, so a callback can tell a fresh computation from a cached one. Besides the payload, it receives the card object, the resolved `Range` and the `Scope`. That is enough to recompute or annotate a value without querying from scratch. The cache does not store your changes, so the filter applies them again on each request.",
    "params": [
      {
        "name": "payload",
        "type": "array",
        "desc": "The card's response, including its `meta` block."
      },
      {
        "name": "card",
        "type": "\\FluentCommunity\\App\\Services\\Insights\\Contracts\\Card",
        "desc": "The card that produced it."
      },
      {
        "name": "range",
        "type": "\\FluentCommunity\\App\\Services\\Insights\\Range",
        "desc": "The resolved date range."
      },
      {
        "name": "scope",
        "type": "\\FluentCommunity\\App\\Services\\Insights\\Scope",
        "desc": "The resolved space or course scope."
      }
    ],
    "returns": "`array`: the payload sent to the client.",
    "related": [
      "fluent_community/insights/cards"
    ]
  },
  "fluent_community/insights/attention_items": {
    "summary": "Filters the rows of the \"Needs attention\" card on the Overview page.",
    "details": "Core adds the queues it owns: unanswered posts, content waiting for review and members waiting for approval. Pro adds open moderation reports. Each row has `key`, `label`, `action`, `severity` (`crit`, `warn` or `info`), `hint`, `count`, `link` and a `preview` array. The card re-indexes the result with `array_values()`. So string keys help only to replace or unset an existing row inside the filter.",
    "params": [
      {
        "name": "items",
        "type": "array",
        "desc": "Rows, each `[key, label, action, severity, hint, count, link, preview[]]`."
      },
      {
        "name": "scope",
        "type": "\\FluentCommunity\\App\\Services\\Insights\\Scope",
        "desc": "The resolved space or course scope. Row links should respect it."
      }
    ],
    "returns": "`array`: the rows to show. Keys are discarded.",
    "related": [
      "fluent_community/insights/cards"
    ]
  },
  "fluent_community/insights/track_visit": {
    "summary": "Return false to stop the plugin from recording a member's visit.",
    "details": "It guards the only Insights metric that cannot be backfilled. FluentCommunity stores visits nowhere else. So a visit you skip here is missing from every past-range report for good. Use it on privacy-strict sites, or to leave out staff accounts. It controls the write only. It does not hide visits already recorded; `fluent_community/insights/excluded_user_ids` does that.",
    "params": [
      {
        "name": "track",
        "type": "bool",
        "desc": "Whether to record the visit. True by default."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "The member whose visit is being recorded."
      }
    ],
    "returns": "`bool`: false skips the increment.",
    "related": [
      "fluent_community/insights/retention_days",
      "fluent_community/insights/excluded_user_ids"
    ]
  },
  "fluent_community/insights/retention_days": {
    "summary": "Filters how many days the plugin keeps daily activity rows before it prunes them.",
    "details": "The default is 761 days (about 25 months). That keeps both sides of a year-over-year comparison of the last 12 months. The value is cast to int. Any value below 1 turns pruning off and keeps every row. A lower value deletes history that cannot be rebuilt, because the daily table is the only record of visits.",
    "params": [
      {
        "name": "days",
        "type": "int",
        "desc": "Days of history to keep. 761 by default."
      }
    ],
    "returns": "`int`: days to keep. A value below 1 keeps everything.",
    "related": [
      "fluent_community/insights/track_visit"
    ]
  },
  "fluent_community/insights/excluded_user_ids": {
    "summary": "Filters the members left out of every Insights metric.",
    "details": "The default comes from the leaderboard's exclusion list (`fcom_leaderboard_excluded_user_ids`). So a site that already hides staff from the leaderboard also hides them from reporting. The plugin normalises the IDs to integers. Unlike `fluent_community/insights/track_visit`, this filter applies at read time and to all metrics. So a change also reshapes past ranges.",
    "params": [
      {
        "name": "userIds",
        "type": "int[]",
        "desc": "Member IDs to exclude. Defaults to the leaderboard exclusion option."
      }
    ],
    "returns": "`int[]`: the IDs to exclude, cast to integers.",
    "related": [
      "fluent_community/insights/track_visit"
    ]
  },
  "fluent_community/insights/contributor_weights": {
    "summary": "Filters the weight of each action in the top-contributors score.",
    "details": "The defaults are posts 3, comments 2 and reactions 1, so one post counts as much as three reactions. The returned array is merged over the defaults, and every value is cast to float. So a partial array changes only the keys it names, and an unknown key is ignored. The weights decide the ranking only. They do not change the underlying counts.",
    "params": [
      {
        "name": "weights",
        "type": "array",
        "desc": "`posts`, `comments` and `reactions` weights. 3, 2 and 1 by default."
      }
    ],
    "returns": "`array`: merged over the defaults and cast to float.",
    "related": [
      "fluent_community/insights/cards"
    ]
  },
  "fluent_community/certificate/issued": {
    "summary": "Fires after a certificate row is written, for a course completion, a manual issue or a backfill.",
    "details": "By the time it runs, the certificate is saved with its credential ID, serial and frozen merge values. The global issuing lock is already released. No email has been sent yet, and no Open Badge exists, because badges are built on demand. The module's own listeners clear the Open Badge status-list cache and queue the holder's email. The email is queued only when the certificate asked to notify and the site setting allows it. The hook does not fire when the member already holds a certificate for that course, so it is not a reliable course-completed signal.",
    "params": [
      {
        "name": "certificate",
        "type": "\\FluentCommunityPro\\App\\Modules\\Certificates\\Models\\Certificate",
        "desc": "The saved certificate."
      },
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course|null",
        "desc": "The course, or `null` for a manual certificate issued without one."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "The holder, or 0 for a manual certificate with no account."
      }
    ],
    "related": [
      "fluent_community/certificate/reissued",
      "fluent_community/certificate/issued_email",
      "fluent_community/certificate/can_issue"
    ]
  },
  "fluent_community/certificate/reissued": {
    "summary": "Fires after a course certificate is rebuilt onto the current template version.",
    "details": "By the time it runs, the merge values, template version and reissue stamps are saved, and the cached preview image is cleared. The credential ID, serial, issue date, expiry and status do not change. A listener must not treat this as a new credential. It never fires for a manual certificate or a revoked one; both are refused earlier.",
    "params": [
      {
        "name": "certificate",
        "type": "\\FluentCommunityPro\\App\\Modules\\Certificates\\Models\\Certificate",
        "desc": "The reissued certificate, refreshed from the saved row."
      },
      {
        "name": "byUserId",
        "type": "int",
        "desc": "The administrator who reissued it."
      }
    ],
    "related": [
      "fluent_community/certificate/issued"
    ]
  },
  "fluent_community/certificate/{action}": {
    "summary": "The name built at runtime behind the suspended, reinstated and revoked actions.",
    "details": "Pro fires `'fluent_community/certificate/' . $action` from one place, where `$action` is `suspended`, `reinstated` or `revoked`. Hook the concrete names, not this placeholder. The placeholder explains why searching the source for those three hook names finds no `do_action()` call.",
    "params": [
      {
        "name": "certificate",
        "type": "\\FluentCommunityPro\\App\\Modules\\Certificates\\Models\\Certificate",
        "desc": "The certificate whose status changed."
      },
      {
        "name": "byUserId",
        "type": "int",
        "desc": "The administrator who changed it."
      }
    ],
    "related": [
      "fluent_community/certificate/suspended",
      "fluent_community/certificate/reinstated",
      "fluent_community/certificate/revoked"
    ]
  },
  "fluent_community/certificate/suspended": {
    "summary": "Fires when a certificate is suspended, which can be undone.",
    "details": "The status, the reason and who changed it are saved, and the per-certificate lock is released. It fires only on a real change. The precondition is checked again on a fresh copy of the row, so a stale caller gets an error and no action. The module clears the Open Badge status-list cache here. A suspended certificate also stops the course from issuing that holder a new one until it is reinstated.",
    "params": [
      {
        "name": "certificate",
        "type": "\\FluentCommunityPro\\App\\Modules\\Certificates\\Models\\Certificate",
        "desc": "The suspended certificate."
      },
      {
        "name": "byUserId",
        "type": "int",
        "desc": "The administrator who suspended it."
      }
    ],
    "related": [
      "fluent_community/certificate/reinstated",
      "fluent_community/certificate/revoked",
      "fluent_community/certificate/{action}"
    ]
  },
  "fluent_community/certificate/reinstated": {
    "summary": "Fires when a suspended certificate is made valid again.",
    "details": "Only a suspended certificate reaches this point, so this hook marks the one way back. The stored reason is cleared, and the module's listener drops the Open Badge status-list cache. Revoked certificates never arrive here, because revoking is final.",
    "params": [
      {
        "name": "certificate",
        "type": "\\FluentCommunityPro\\App\\Modules\\Certificates\\Models\\Certificate",
        "desc": "The reinstated certificate."
      },
      {
        "name": "byUserId",
        "type": "int",
        "desc": "The administrator who reinstated it."
      }
    ],
    "related": [
      "fluent_community/certificate/suspended",
      "fluent_community/certificate/{action}"
    ]
  },
  "fluent_community/certificate/revoked": {
    "summary": "Fires when a certificate is revoked, which cannot be undone.",
    "details": "The status and the reason are saved, and the module clears the Open Badge status-list cache. Revoking is final in two ways. No endpoint reinstates the certificate, and the course does not issue that holder a new one even if they complete it again. The public status list shows a revoked certificate the same way as a suspended one. A listener that needs the difference should read the certificate.",
    "params": [
      {
        "name": "certificate",
        "type": "\\FluentCommunityPro\\App\\Modules\\Certificates\\Models\\Certificate",
        "desc": "The revoked certificate."
      },
      {
        "name": "byUserId",
        "type": "int",
        "desc": "The administrator who revoked it."
      }
    ],
    "related": [
      "fluent_community/certificate/suspended",
      "fluent_community/certificate/{action}"
    ]
  },
  "fluent_community/certificate/before_manual_issue": {
    "summary": "Filters one row of a manual issue before any account is created or anything is written.",
    "details": "Return a `WP_Error` to reject the row. The rest of the batch continues, and the error becomes that row's result. The code reads the array's keys directly afterwards, without merging defaults, so a dropped key causes an error. Values returned here are not sanitized again before they are stored, so a filter can write any merge tag onto the certificate. It fires once per row, up to 25 times in one request, and only for manual issuing. The course rules (`can_issue`, one certificate per course) do not apply.",
    "params": [
      {
        "name": "data",
        "type": "array",
        "desc": "`name`, `email`, `user_id`, `template`, `course`, `values`, `privacy`, `issued_at`, `expires_at` and `notify`. `user_id` is 0 when the account is still to be created."
      },
      {
        "name": "input",
        "type": "array",
        "desc": "The raw request row merged with the per-request options."
      }
    ],
    "returns": "`array`: the row to issue, or a `WP_Error` to reject this row only.",
    "related": [
      "fluent_community/certificate/manual_updated",
      "fluent_community/certificate/can_issue"
    ]
  },
  "fluent_community/certificate/manual_updated": {
    "summary": "Fires after an administrator edits a manual certificate.",
    "details": "`$changed` names the areas that actually changed, from `name`, `email`, `account`, `privacy`, `expiry`, `template_version` and `values`. It does not fire when the submitted values match what was stored, so it marks a real change. Course certificates and revoked certificates are refused earlier and never reach it. The credential ID, serial and issue date cannot change here, so the Open Badge status-list cache is not cleared.",
    "params": [
      {
        "name": "certificate",
        "type": "\\FluentCommunityPro\\App\\Modules\\Certificates\\Models\\Certificate",
        "desc": "The updated certificate."
      },
      {
        "name": "changed",
        "type": "string[]",
        "desc": "Which areas changed."
      },
      {
        "name": "byUserId",
        "type": "int",
        "desc": "The administrator who made the change."
      }
    ],
    "related": [
      "fluent_community/certificate/before_manual_issue"
    ]
  },
  "fluent_community/certificate/can_issue": {
    "summary": "Decides whether a course certificate may be issued to a member.",
    "details": "Return anything falsy to block it. The result is tested for truth, not cast, so `0`, `''` and `null` all block. It runs after the template and member checks, but before the issuing lock and the check for an existing certificate. So it fires on every completion of a certificate-enabled course, including ones where a certificate already exists or was revoked. Core also fires course completion again when a lesson published later is finished. Blocking here does not withdraw a certificate already issued, and it has no effect on manual certificates. Backfills use the same path, so it applies to them too.",
    "params": [
      {
        "name": "canIssue",
        "type": "bool",
        "desc": "Whether to issue. `true` by default."
      },
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The completed course."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "The member who completed it."
      },
      {
        "name": "args",
        "type": "array",
        "desc": "`source` (`auto`, `backfill` or a caller's own value), and the issuing dates when given."
      }
    ],
    "returns": "`bool`: falsy blocks the issue, and the caller receives an error.",
    "related": [
      "fluent_community/certificate/issue_failed",
      "fluent_community/certificate/issued"
    ]
  },
  "fluent_community/certificate/can_see_profile_certificates": {
    "summary": "Decides whether one member may see another member's certificates on their profile.",
    "details": "The default follows the site's profile visibility setting for certificates, which defaults to owner only. The result is cast to bool. It is not called when the viewer is the owner, so it cannot hide a member's own tab. It is one gate among several. Core profile visibility, the profile's status and a query for issued, public certificates still apply. So returning `true` never shows a private, suspended or revoked certificate. An expired certificate keeps the status `issued`, so other viewers can still see it.",
    "params": [
      {
        "name": "allowed",
        "type": "bool",
        "desc": "Whether the viewer may see them, from the site setting."
      },
      {
        "name": "ownerId",
        "type": "int",
        "desc": "The profile's owner."
      },
      {
        "name": "currentUserId",
        "type": "int",
        "desc": "The viewer, or 0 for a guest."
      }
    ],
    "returns": "`bool`: cast from whatever you return.",
    "related": [
      "fluent_community/certificate/linkedin_params"
    ]
  },
  "fluent_community/certificate/issue_failed": {
    "summary": "Fires when an automatic issue on course completion did not produce a certificate.",
    "details": "It is a notification hook only: nothing reads the result and nothing retries. The error code says what happened: no published template, an unknown member, a block from `fluent_community/certificate/can_issue`, or a busy issuing lock. A member who already holds a certificate, or holds a revoked one, is left out on purpose, so a repeat completion stays silent. It fires only for automatic issuing on completion. Backfills, manual issues and direct calls get the error as a return value instead.",
    "params": [
      {
        "name": "result",
        "type": "\\WP_Error",
        "desc": "Why the issue failed."
      },
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The completed course."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "The member it would have been issued to."
      }
    ],
    "related": [
      "fluent_community/certificate/can_issue"
    ]
  },
  "fluent_community/certificate/issued_email": {
    "summary": "Filters the subject and body of the certificate notification email.",
    "details": "Return an array with a `subject` and a `body`. If either one is empty, the email is not sent. The body is used as complete HTML and is not wrapped or escaped afterwards. The filter runs inside a background job, not in the request that issued the certificate. So a filter must not depend on the current user, a nonce or the request payload. The job reads the certificate again and stops if it is no longer in force. The recipient is chosen before the filter and cannot be changed through it. The whole path is skipped when the certificate was issued without notification, or when the site setting turns the email off. Backfills, imports and manual issues with notification off are issued without notification.",
    "params": [
      {
        "name": "email",
        "type": "array",
        "desc": "`subject` and `body`."
      },
      {
        "name": "certificate",
        "type": "\\FluentCommunityPro\\App\\Modules\\Certificates\\Models\\Certificate",
        "desc": "The certificate being announced."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User|null",
        "desc": "The holder, or `null` for a manual certificate with no account."
      }
    ],
    "returns": "`array`: an empty subject or body cancels the email.",
    "related": [
      "fluent_community/certificate/issued"
    ]
  },
  "fluent_community/certificate/linkedin_params": {
    "summary": "Filters the query parameters of the Add to LinkedIn link.",
    "details": "Every value is URL-encoded after the filter. Encoding a value yourself encodes it twice, and a nested array breaks the encoding. The documented use is replacing the organization name with an organization ID. LinkedIn accepts one or the other, never both. The link is built in three places: the owner's profile certificate cards, the certificate email and the verification page. On the verification page it is built only for the holder, and only for a valid certificate that is not private.",
    "params": [
      {
        "name": "params",
        "type": "array",
        "desc": "The LinkedIn parameters, including the certificate name, issuer, dates, URL and ID."
      },
      {
        "name": "certificate",
        "type": "\\FluentCommunityPro\\App\\Modules\\Certificates\\Models\\Certificate",
        "desc": "The certificate the link is for."
      }
    ],
    "returns": "`array`: the parameters, each URL-encoded afterwards.",
    "related": [
      "fluent_community/certificate/can_see_profile_certificates"
    ]
  },
  "fluent_community/certificate/max_image_bytes": {
    "summary": "Filters the size limit for a template image upload.",
    "details": "It defaults to 5 MB and is cast to int. Raising it does not raise the upload limits of PHP or WordPress. Those apply first, and a file over them gets the error that no upload file was received. The accepted types are JPG, PNG and WebP. SVG is excluded on purpose, and the type list cannot be filtered.",
    "params": [
      {
        "name": "maxBytes",
        "type": "int",
        "desc": "Largest upload size in bytes. 5 MB by default."
      }
    ],
    "returns": "`int`: the limit in bytes.",
    "related": []
  },
  "fluent_community/certificate/merge_values": {
    "summary": "Filters the values printed on a course certificate, at the moment they are frozen.",
    "details": "It covers the student, course, certificate and site tags. The return value is cast to an array and every value to a string, so a nested array causes an array-to-string conversion. The values are a snapshot. A later change to a member's name or a course title reaches an existing certificate only through a deliberate reissue. On reissue, the original completion date is put back after the filter, so changing that tag there has no effect. On a new issue, the filter runs while the global issuing lock is held. A slow filter therefore delays certificate issuing across the whole site. It does not run for manual certificates, which build their values from the admin's form. A custom tag added here is missing from every manual certificate.",
    "params": [
      {
        "name": "values",
        "type": "array",
        "desc": "Merge tag => printed string."
      },
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course being certified."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "The holder."
      },
      {
        "name": "context",
        "type": "array",
        "desc": "The issue and expiry dates, the completion date, the credential ID and the serial."
      }
    ],
    "returns": "`array`: converted to an array of strings.",
    "related": [
      "fluent_community/certificate/issued"
    ]
  },
  "fluent_community/certificate/open_badge_credential": {
    "summary": "Filters the Open Badges 3.0 credential for a certificate, just before it is signed.",
    "details": "The JWT claims are built from the filtered document afterwards. Changing the credential's ID therefore changes the token ID. The validity dates must stay strings that a date parser understands. Removing or renaming the issuer, the ID, the subject ID or the start date causes PHP errors instead of a clean failure. It runs once per download and nothing is stored, so there is no cache to clear. It does not affect the issuer profile or the status list, which are separate documents.",
    "params": [
      {
        "name": "credential",
        "type": "array",
        "desc": "The unsigned credential document."
      },
      {
        "name": "certificate",
        "type": "\\FluentCommunityPro\\App\\Modules\\Certificates\\Models\\Certificate",
        "desc": "The certificate it describes."
      }
    ],
    "returns": "`array`: the document that gets signed.",
    "related": [
      "fluent_community/certificate/open_badges_enabled"
    ]
  },
  "fluent_community/certificate/open_badges_enabled": {
    "summary": "Switches Open Badge downloads off for the site.",
    "details": "Returning false hides the download button and makes the badge endpoints answer 422. The issuer, public key and status list keep working, so badges downloaded earlier still verify. The filter runs only when the server can sign at all. Without the required OpenSSL functions it is never called, so returning true cannot turn badges on. The result is used as a bool. It can run several times in one page, once per certificate card.",
    "params": [
      {
        "name": "enabled",
        "type": "bool",
        "desc": "Whether badge downloads are offered. `true` by default."
      }
    ],
    "returns": "`bool`: false turns the downloads off.",
    "related": [
      "fluent_community/certificate/open_badge_credential"
    ]
  },
  "fluent_community/certificate/user_certificates_deleted": {
    "summary": "Fires after every certificate of a member is deleted, for an account deletion or a privacy erasure.",
    "details": "The rows are gone by the time this runs, so their verification URLs return 404. After an account deletion, the WordPress user no longer exists either. After a privacy erasure, the user still exists. When the module is on, its listener drops every Open Badge status-list cache, because the deleted IDs are no longer known. This is the one certificate hook that still fires when the certificates module is off. A listener must not assume the module's services are registered. It does not fire when the member had no certificates. An erasure that matches an account-less holder by email deletes those certificates on a separate path that does not fire it.",
    "params": [
      {
        "name": "userId",
        "type": "int",
        "desc": "The member whose certificates were deleted."
      },
      {
        "name": "count",
        "type": "int",
        "desc": "How many rows were deleted."
      }
    ],
    "related": [
      "fluent_community/certificate/revoked"
    ]
  },
  "fluent_community/search/providers": {
    "summary": "Registers the result types that global search can answer, each with the callable that answers it.",
    "details": "Each key is the type name that the client asks for. The callable receives the parsed query, the user or null, and the request arguments (`limit`, `page`, `space` and `sort`). Core registers posts, comments, people and spaces. The course module adds courses through this same filter. The service drops entries that are not callable, without a warning. If you return anything other than an array, search is turned off, core types included. The controller sanitises the requested type names with `sanitize_key()`, so a key with uppercase letters can never match. A provider runs only when the request asks for its type. It must apply the caller's own visibility rules, because guests can reach search when the community's access level is public.",
    "params": [
      {
        "name": "providers",
        "type": "array",
        "desc": "Type name => callable(SearchQuery $query, User|null $user, array $args)."
      }
    ],
    "returns": "`array`: entries that are not callable are dropped. A non-array turns search off.",
    "related": [
      "fluent_community/search/api_response"
    ]
  },
  "fluent_community/search/api_response": {
    "summary": "Filters the whole global search response, after every requested provider has run.",
    "details": "The controller returns the filtered value to the client as it is, with no reshaping or validation. `results` is an object, not an array, so an empty result set serialises as `{}`. A filter that treats it as an array fails. The filter also runs for a query that is too short to search. In that case `results` is empty and no provider ran. You can add keys, but the portal ignores them. The portal sends several requests during one search session, so the filter does not run once per user search.",
    "params": [
      {
        "name": "response",
        "type": "array",
        "desc": "`results` (an object keyed by type), `terms`, and `execution_time` in seconds."
      },
      {
        "name": "query",
        "type": "\\FluentCommunity\\App\\Services\\Search\\SearchQuery",
        "desc": "The parsed query, with its trimmed text and extracted terms."
      },
      {
        "name": "types",
        "type": "string[]",
        "desc": "The result types that the request asked for."
      }
    ],
    "returns": "`array`: returned to the client unchanged.",
    "related": [
      "fluent_community/search/providers"
    ]
  },
  "fluent_community/quiz/graded": {
    "summary": "Fires when a manually graded quiz result stops being pending.",
    "details": "It fires on that change only. The result row is saved with its new answers, score and status by the time this runs. Grading a result that is no longer pending does not fire it again. Pro's own listener creates the student's notification and sends the graded email in the same request. A slow listener here makes the grader's request slower.",
    "params": [
      {
        "name": "result",
        "type": "\\FluentCommunityPro\\App\\Modules\\Quiz\\QuizModel",
        "desc": "The graded result, read again from the saved row."
      },
      {
        "name": "quiz",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\CourseLesson",
        "desc": "The quiz lesson."
      },
      {
        "name": "byUserId",
        "type": "int",
        "desc": "The user who graded it."
      }
    ],
    "related": [
      "fluent_community/quiz/send_graded_email",
      "fluent_community/quiz/submitted"
    ]
  },
  "fluent_community/quiz/send_graded_email": {
    "summary": "Filters whether a student gets the email that tells them their quiz was graded.",
    "details": "The in-app notification is created either way; this filter controls the email only. It runs only when a result leaves the pending state, so it never runs for a quiz graded automatically or for a regrade. The filter runs before the check for undeliverable addresses, so it also runs for those addresses. They get no email even when the filter returns `true`.",
    "params": [
      {
        "name": "send",
        "type": "bool",
        "desc": "Whether to send the email. `true` by default."
      },
      {
        "name": "result",
        "type": "\\FluentCommunityPro\\App\\Modules\\Quiz\\QuizModel",
        "desc": "The graded result."
      }
    ],
    "returns": "`bool`: `false` skips the email and keeps the notification.",
    "related": [
      "fluent_community/quiz/graded"
    ]
  },
  "fluent_community/action_query_key": {
    "summary": "Renames the query argument that the portal uses for its own actions.",
    "details": "The default is `fcom_action`. The plugin validates the returned key; it does not cast it. A valid key has 3 to 32 characters, each a lowercase letter, a digit or `_`. It must not match a WordPress query variable or one of the portal's own argument names. The plugin ignores an invalid key without a warning and uses the default. The `FLUENT_COMMUNITY_ACTION_KEY` constant takes priority. When the constant is defined and valid, the filter never runs. A new key does not retire the old one: `fcom_action` keeps working alongside it.",
    "params": [
      {
        "name": "key",
        "type": "string",
        "desc": "The query key. `fcom_action` by default."
      }
    ],
    "returns": "`string`: ignored unless it passes validation.",
    "related": [
      "fluent_community/portal_action_auth"
    ]
  },
  "fluent_community/auth_paths": {
    "summary": "Sets the portal paths for the login, signup and password reset screens.",
    "details": "The keys are `login`, `signup` and `reset_password`. The defaults are `login`, `signup` and `reset-password`. A key you leave out keeps its default. An empty value for a screen turns that path off. If you return anything that is not an array, the plugin ignores the filter and uses the defaults. Each slug must be lowercase letters and digits with single hyphens between them, at most 64 characters. It must not match a portal route or a slug from an earlier screen in the same array. An invalid slug falls back to its default, or turns off when the default is taken too. When the portal is at the site root, a slug that matches a published page or post turns off, so that page keeps its URL.",
    "params": [
      {
        "name": "paths",
        "type": "array",
        "desc": "`login`, `signup` and `reset_password` slugs."
      }
    ],
    "returns": "`array`. A non-array return is ignored. Invalid slugs fall back.",
    "notes": [
      "These paths are only used when the site has pretty permalinks and the portal is not in hash-routing mode. Otherwise the links fall back to the query-argument form.",
      "Extra keys are ignored, so a fourth auth screen cannot be added this way."
    ],
    "related": [
      "fluent_community/app_route_paths"
    ]
  },
  "fluent_community/can_install_addons": {
    "summary": "Turns off installing and activating add-ons from inside the community.",
    "details": "The default is true, and the result is cast to bool. The filter can only restrict. WordPress's own `install_plugins` and `activate_plugins` capabilities still apply, so returning true gives no one extra rights. It guards the install endpoint itself, not only the buttons. A host that wants to lock this down should use this filter instead of hiding the UI.",
    "params": [
      {
        "name": "canInstall",
        "type": "bool",
        "desc": "Whether add-ons may be installed. True by default."
      }
    ],
    "returns": "`bool`: cast from the returned value.",
    "related": [
      "fluent_community/install_fluent_event_plugin"
    ]
  },
  "fluent_community/can_use_custom_js": {
    "summary": "Decides who may save, see and run the community's custom JavaScript.",
    "details": "The second argument says which of the three the caller asks about: `save`, `ui` or `output`. `output` defaults to true. `save` and `ui` default to whether the current user has `unfiltered_html`. The result is cast to bool. The three contexts are independent, so a callback that returns one value for every context changes all three. `save` is the dangerous one. Pro prints the stored script into the portal footer unescaped, for every visitor. The free plugin defines the check in `Utility::canUseCustomJs()`, but only Pro calls it: for its snippet settings and its footer output.",
    "params": [
      {
        "name": "allowed",
        "type": "bool",
        "desc": "Whether it is allowed."
      },
      {
        "name": "context",
        "type": "string",
        "desc": "`save`, `ui` or `output`."
      }
    ],
    "returns": "`bool`: cast from the returned value.",
    "notes": [
      "Hook it with three arguments declared, or the context is invisible and every context gets the same answer."
    ]
  },
  "fluent_community/check_rate_limit/giphy": {
    "summary": "Runs before a Giphy search is sent, so a listener can refuse it.",
    "details": "To refuse, throw an exception. The endpoint then answers 429 with the exception's message. Returning a value does nothing. The client sees the message as written, so keep internal detail out of it. The endpoint catches only exceptions, so a PHP `Error` escapes as a 500. Core's own rate limiter listens here and exempts site admins before it counts. The hook fires only for a logged-in member. The cached first page of trending GIFs is served before this point, so the hook does not fire for every Giphy request.",
    "params": [
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User",
        "desc": "The member making the search."
      }
    ],
    "related": [
      "fluent_community/rate_limit/giphy_per_minute"
    ]
  },
  "fluent_community/rate_limit/giphy_per_minute": {
    "summary": "Sets how many Giphy searches one member may make per minute.",
    "details": "The default is 30, and core uses the value as given. Return a positive integer: zero, a negative number or null blocks every request for that member. The window is a fixed minute per member that starts at the member's first search. A new value applies to a window that is already running. A refused search is not counted. If the counter lock times out, the request is refused.",
    "params": [
      {
        "name": "limit",
        "type": "int",
        "desc": "Searches allowed per minute. 30 by default."
      }
    ],
    "returns": "`int`. Used without casting.",
    "related": [
      "fluent_community/check_rate_limit/giphy"
    ]
  },
  "fluent_community/cloud_storage_strict": {
    "summary": "Decides whether an upload fails when cloud storage cannot take it.",
    "details": "The default is the value of the `FLUENT_COMMUNITY_CLOUD_STORAGE_STRICT` constant, and the result is cast to bool. In strict mode, a failed push deletes the local file and returns an error. Outside strict mode, most failed pushes keep the file on the server instead. Pro reads the filter in two places: once per upload, and once at bootstrap during `plugins_loaded`. Watch the bootstrap reading. With the cloud storage feature off and strict mode on, Pro refuses every upload. A filter added on `init` runs too late to change that branch.",
    "params": [
      {
        "name": "strict",
        "type": "bool",
        "desc": "Whether a failed push fails the upload. False by default."
      }
    ],
    "returns": "`bool`: cast from the returned value.",
    "related": [
      "fluent_community/cloud_storage_upload_failed"
    ]
  },
  "fluent_community/cloud_storage_upload_failed": {
    "summary": "Fires when Pro cloud storage refuses an upload.",
    "details": "Core has already deleted the local file when this runs, and no media row was written. The path is useful for logging only. It fires once per failed file, so one request with several files can fire it several times. It fires only in strict mode, including strict mode with cloud storage turned off. Without strict mode it never fires. A push that fails with an exception or an empty answer then keeps the file on the server. A push that returns a `WP_Error` refuses the upload but keeps the local file.",
    "params": [
      {
        "name": "mediaPath",
        "type": "string",
        "desc": "The local path the file had before it was deleted."
      },
      {
        "name": "error",
        "type": "\\WP_Error",
        "desc": "Why the push failed."
      }
    ],
    "related": [
      "fluent_community/cloud_storage_strict"
    ]
  },
  "fluent_community/cloudflare_ip_ranges": {
    "summary": "Sets which address ranges the plugin trusts to send Cloudflare's visitor-IP header.",
    "details": "This list decides whether the plugin believes the client-supplied `CF-Connecting-IP` header over the real connecting address. The resulting IP feeds the login rate limit and the certificate check rate limit. If you widen the list, a visitor can choose the IP that the community sees. The filter receives the full published Cloudflare list. A callback that returns only its own ranges replaces the whole list, so return the full list you want. Each entry must be a CIDR block or an exact address; anything else never matches. An empty array turns Cloudflare detection off. The separate trusted-proxy path (`fluent_community/trusted_proxies`) then decides.",
    "params": [
      {
        "name": "ranges",
        "type": "string[]",
        "desc": "CIDR blocks and exact addresses, IPv4 and IPv6."
      }
    ],
    "returns": "`string[]`: cast to an array.",
    "related": [
      "fluent_community/trusted_proxies"
    ]
  },
  "fluent_community/course/enrollment_scheduled": {
    "summary": "Fires when a member gets a future start date for a course.",
    "details": "The enrolment row is written by the time this runs, with status `scheduled`. The member has no access yet: the course still reports them as not enrolled. `fluent_community/course/enrolled` fires later, when the date arrives. This hook never fires for a member who is already active in the course. It never fires for a date that has already passed: that case enrols the member at once and fires the enrolled hook instead. Access opens through an hourly sweep or on the member's own next visit. So the enrolled hook can fire some time after the start date, as late as the next hourly sweep.",
    "params": [
      {
        "name": "course",
        "type": "\\FluentCommunity\\Modules\\Course\\Model\\Course",
        "desc": "The course."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "The member."
      },
      {
        "name": "startsAt",
        "type": "string",
        "desc": "When access opens, in site time as `Y-m-d H:i:s`."
      },
      {
        "name": "by",
        "type": "string",
        "desc": "What scheduled it. `by_admin` by default."
      },
      {
        "name": "enrollment",
        "type": "\\FluentCommunity\\App\\Models\\SpaceUserPivot",
        "desc": "The scheduled enrolment row."
      }
    ],
    "notes": [
      "Declare five arguments to receive the enrollment row; the default of one gives you the course alone.",
      "Scheduling several members runs this once per member."
    ],
    "related": [
      "fluent_community/course/scheduled_enrollment_removed",
      "fluent_community/course/enrolled"
    ]
  },
  "fluent_community/course/scheduled_enrollment_removed": {
    "summary": "Fires when a scheduled course enrolment is cancelled before it opened.",
    "details": "The scheduled rows are already deleted when this runs. It takes the place of `fluent_community/course/student_left`, which does not fire here because the member was never active in the course. The two hooks never both fire for one removal.",
    "params": [
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\BaseSpace",
        "desc": "The course. Type-hint `BaseSpace`: a caller that passed an ID produces a plain space model without the course relations."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "The member whose scheduled enrolment was cancelled."
      },
      {
        "name": "by",
        "type": "string",
        "desc": "What removed it. `self` by default."
      }
    ],
    "related": [
      "fluent_community/course/enrollment_scheduled"
    ]
  },
  "fluent_community/default_main_menu_items": {
    "summary": "Sets the default main menu items, so an add-on can add its own.",
    "details": "Items are keyed by slug. Each one has its title, whether it is a system item, whether it is locked, and whether it starts enabled. The core items are in the array too. Core merges the result with the menu that the admin saved. A saved item takes its `is_system`, `is_locked` and `is_unavailable` flags from here. A saved system item also takes its link and, when it has no icon, its icon. An add-on item that the saved menu does not have is appended. A saved system item whose slug is no longer supplied is dropped. That last rule removes an add-on's item when the add-on is deactivated, so the filter must answer on every request, not once at install time. A core slug that the saved menu lacks is not appended. Core caches the menu for the rest of the request the first time it builds the menu for display, so add the filter early. An add-on usually also has to register its route, or the item links nowhere.",
    "params": [
      {
        "name": "items",
        "type": "array",
        "desc": "Slug => item definition."
      }
    ],
    "returns": "`array`. The menu items available to the portal.",
    "related": [
      "fluent_community/app_route_paths",
      "fluent_community/main_menu_items"
    ]
  },
  "fluent_community/feed/message_required": {
    "summary": "Decides whether a post must have a message, so a content type can allow an empty one.",
    "details": "The default is true, and core tests only whether the value is truthy. The third argument is the existing post on an edit and null on a create. Use it to tell the two apart. On a create, space resolution has not run yet, so the request has only the raw `space` slug. On an edit, this runs before the permission check. So the existing post is not yet known to belong to the caller. A message of only whitespace or HTML entities counts as empty. An allowed empty message also turns off duplicate detection for that post.",
    "params": [
      {
        "name": "required",
        "type": "bool",
        "desc": "Whether a message is required. True by default."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The raw request payload, before sanitizing."
      },
      {
        "name": "existingFeed",
        "type": "\\FluentCommunity\\App\\Models\\Feed|null",
        "desc": "The stored post on an edit, null on a create."
      }
    ],
    "returns": "`bool`: tested for truthiness.",
    "notes": [
      "Declare three arguments. With the default of one you cannot tell a create from an edit and will relax the rule for every post."
    ]
  },
  "fluent_community/fluent_event/init": {
    "summary": "Fires when the FluentEvent integration is on, so that the events add-on can register itself.",
    "details": "It runs while the plugins load (during `plugins_loaded`), before `init`. So a listener added on `init` never sees it. For that reason, the FluentEvent add-on may also call its own handler directly afterwards. A listener can then run with no arguments at all, so give the callback default values. The hook does not fire when the integration is off, and a listener must not treat it as one-time setup. The settings it carries are raw stored values. Sanitise the route slug before you use it.",
    "params": [
      {
        "name": "app",
        "type": "\\FluentCommunity\\Framework\\Foundation\\Application",
        "desc": "The application instance."
      },
      {
        "name": "settings",
        "type": "array",
        "desc": "The integration settings, including the events route slug."
      }
    ],
    "related": [
      "fluent_community/install_fluent_event_plugin"
    ]
  },
  "fluent_community/getting_started_steps": {
    "summary": "Adds, removes or reorders the steps on the getting-started checklist that community admins see.",
    "details": "The service sanitises everything you return again, instead of escaping it later. So it strips markup from a title or a description. It drops a step with no key, no title or a duplicate key, and it drops unknown fields. It keeps an action only when the action is a URL, a portal route or an event name in the expected shape. Otherwise the step shows without a button. A non-array return empties the checklist. Core detects its own steps from site data on every read and never stores them. So a step that you hard-code as done stays done for good. Progress counts only the required steps, so an optional step never holds completion back.",
    "params": [
      {
        "name": "steps",
        "type": "array",
        "desc": "The checklist steps, in display order."
      },
      {
        "name": "userId",
        "type": "int",
        "desc": "The admin who views the checklist."
      }
    ],
    "returns": "`array`: sanitised again. A non-array empties the list.",
    "notes": [
      "Which core steps appear depends on the install: one needs Pro, another needs the course module."
    ]
  },
  "fluent_community/install_fluent_event_plugin": {
    "summary": "Fires when an administrator asks to install the FluentEvent plugin from the add-ons screen.",
    "details": "FluentEvent is not hosted on wordpress.org, so core has no installer for it. Pro listens and downloads the plugin from the vendor, then installs it inside the same request. The name of Pro's installer helper suggests a background job, but it runs in the request. The endpoint checks for Pro before it fires the action. It also checks that something listens. A site with no listener gets an error that tells it to install the plugin manually. A listener reports a failure by throwing an exception, and the endpoint returns the message to the client.",
    "related": [
      "fluent_community/fluent_event/init",
      "fluent_community/can_install_addons",
      "fluent_community/install_messaging_plugin"
    ]
  },
  "fluent_community/mention_members_query_ref": {
    "summary": "Fires with the query that finds member suggestions while someone types a mention.",
    "details": "The query arrives by reference, just before the handler fetches ten suggestions. Every access rule is already applied at that point. The caller must be logged in. When the request names a space, the caller must belong to it, and the query is limited to that space's active members. Without a space, a caller who cannot view the members page only sees people who share a space with them. These clauses control who can be mentioned. If you remove them, you expose members. A limit you add here has no effect, because the handler applies a limit of ten right after. This hook is separate from the general member list hook on purpose. A callback written for the member list does not change mention suggestions.",
    "params": [
      {
        "name": "query",
        "type": "\\FluentCommunity\\Framework\\Database\\Orm\\Builder",
        "desc": "The profile query, by reference."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The request payload."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\BaseSpace|null",
        "desc": "The space the mention is made in, or `null` when the request names no space."
      }
    ],
    "notes": [
      "Declare the first argument by reference if you intend to replace the builder; chaining conditions onto it works either way, but an assignment inside a listener that took it by value is lost.",
      "Declare three arguments to receive the request payload and the space."
    ],
    "related": [
      "fluent_community/space_members_query_ref"
    ]
  },
  "fluent_community/space_members_query_ref": {
    "summary": "Fires with the query behind a space's member list or its join requests, before pagination.",
    "details": "One hook name covers two different queries, and only one runs in a request. The join request query runs when the viewer can approve members and asked for the `pending` status. The active member query runs in every other case. Check the requested status to tell them apart. Otherwise a callback written for one query also changes the other. The active member query sometimes joins the profile table for sorting. Qualify your column names, for example `fcom_space_user.user_id`, because an unqualified column can be ambiguous. The hook fires after the view-members permission check and just before pagination. A limit you add here conflicts with the paginator. To change the output, use the matching response filter. Use this hook for the query only.",
    "params": [
      {
        "name": "query",
        "type": "\\FluentCommunity\\Framework\\Database\\Orm\\Builder",
        "desc": "The membership query, by reference."
      },
      {
        "name": "requestData",
        "type": "array",
        "desc": "The request payload, including the requested status."
      },
      {
        "name": "space",
        "type": "\\FluentCommunity\\App\\Models\\Space",
        "desc": "The space whose members are listed."
      }
    ],
    "related": [
      "fluent_community/mention_members_query_ref",
      "fluent_community/space_members_api_response"
    ]
  },
  "fluent_community/portal_action_auth": {
    "summary": "Fires when a request asks for the portal's authentication screens.",
    "details": "It runs before the portal prints any HTML. There are two ways in: the action query argument and a readable auth path. Only the auth path adds a derived `form` to the payload, so do not rely on `form` being there. One request can use both ways. So a listener that does not end the request may run twice. The payload is raw query data; it is not sanitised or unslashed. By convention, a listener renders the screen and stops the request. Core's auth module does this at the default priority. A second renderer prints duplicate output, unless it runs earlier and exits.",
    "params": [
      {
        "name": "requestData",
        "type": "array",
        "desc": "The raw query arguments, sometimes with a derived `form`."
      }
    ],
    "related": [
      "fluent_community/action_query_key",
      "fluent_community/auth_paths"
    ]
  },
  "fluent_community/powered_by_text": {
    "summary": "Changes the \"Powered by FluentCommunity\" wording in the portal sidebar and in emails.",
    "details": "The second argument says which of the two is being rendered. The email default is left untranslated on purpose, while the portal default is translated. Every call site escapes the result as plain text, so you cannot inject markup or a second link through it. In the portal, the text shows only when the `show_powered_by` customization is on, and only to users who are not site admins. A site admin sees a different block, so test the filter while logged out of an admin account. In email, the filter runs once for each email composed.",
    "params": [
      {
        "name": "text",
        "type": "string",
        "desc": "The wording."
      },
      {
        "name": "context",
        "type": "string",
        "desc": "`portal` or `email`."
      }
    ],
    "returns": "`string`: cast, then escaped as plain text.",
    "related": [
      "fluent_community/powered_by_url"
    ]
  },
  "fluent_community/powered_by_url": {
    "summary": "Changes where the \"Powered by FluentCommunity\" link points.",
    "details": "The URL arrives with its campaign arguments already applied, and the filter also receives those arguments. Unlike the text filter, it has no context argument. The campaign source is the only way to tell the portal footer from an email footer. The site's own affiliate reference (`ref`) is already in the URL, so a new URL drops that attribution. Every call site escapes the result as a URL. The filter does not change the product links elsewhere in the plugin.",
    "params": [
      {
        "name": "url",
        "type": "string",
        "desc": "The link, with campaign arguments applied."
      },
      {
        "name": "params",
        "type": "array",
        "desc": "The campaign arguments used."
      }
    ],
    "returns": "`string`: cast, then escaped as a URL.",
    "related": [
      "fluent_community/powered_by_text"
    ]
  },
  "fluent_community/show_wp_admin_link": {
    "summary": "Hides the WordPress admin link in the portal sidebar.",
    "details": "The default is true, and the value is tested for truthiness. The plugin reads it late, while the sidebar renders. It reads it only for a site admin on a site that runs Pro. On the free plugin, the upgrade link takes that place and the filter never runs. Returning false hides the link only. It does not restrict access to the admin area. The link that WordPress itself adds in the other direction is separate.",
    "params": [
      {
        "name": "show",
        "type": "bool",
        "desc": "Whether to show the link. True by default."
      }
    ],
    "returns": "`bool`: tested for truthiness."
  },
  "fluent_community/smartcode/site_keys": {
    "summary": "Sets which site values a smart code may read.",
    "details": "The default list is short on purpose: the site URL, the WordPress URL and the tagline. Course creators write templates too. The WordPress call behind this filter would also return the administrator's email address and the WordPress version. The site name and the login URL are handled separately and are always available. A key that is not on the list falls back to the smart code's own default value. The match is strict, so return a flat list of strings. The list arrives complete. Return the full list you want, not only your additions, or existing templates stop resolving. Core still escapes the values for their context, so an allowed key cannot add markup. It can still disclose data.",
    "params": [
      {
        "name": "allowedKeys",
        "type": "string[]",
        "desc": "The site keys that a smart code may read."
      }
    ],
    "returns": "`string[]`. Compared strictly, so return strings only.",
    "notes": [
      "It is applied once for every `{{site.…}}` code in a template, not once per template."
    ]
  },
  "fluent_community/mcp/tools": {
    "summary": "Registers MCP tools, so that an add-on can expose its own abilities to AI agents.",
    "details": "The array starts empty: core's own tools are not passed through it. The registrar validates each entry before it keeps it. The name must be a string that starts with `fluent-community/`. The definition needs a label, a description, an array input schema and a callable. `requires` must be one of `manager`, `moderator`, `site_admin` or `course_creator`. The registrar drops an entry that fails any check, without a warning. The only sign is the missing tool in the count on the settings screen. Core's own names always win, so you cannot replace a core tool. Two add-ons can still overwrite each other, and the later one wins. On every call, a registered tool goes through core's full check chain: the gate, the feature flag, the role, then parameter validation.",
    "params": [
      {
        "name": "definitions",
        "type": "array",
        "desc": "Tool name => definition. Empty by default."
      }
    ],
    "returns": "`array`: cast to an array, then validated entry by entry.",
    "notes": [
      "It is applied once per request, including on a plain read of the settings screen, so it fires even when the MCP server is switched off. A listener must not assume the server is live.",
      "The callback receives the validated parameters and should answer with the standard envelope, or an error built by the module's own helper.",
      "Pro registers nine tools this way; on a free site their names are filled by stubs that answer that Pro is required."
    ],
    "related": [
      "fluent_community/mcp/single_result_copy"
    ]
  },
  "fluent_community/mcp/single_result_copy": {
    "summary": "Return false to keep the structured copy of a tool result next to its text copy.",
    "details": "By default, when a result carries both a text copy and a structured copy, the module removes the structured copy. A client then does not show the same answer twice. Return false for a client that reads the structured copy and ignores the text. The filter applies only to FluentCommunity's own MCP endpoint. FluentHub's shared endpoint serves the same tools, and FluentHub shapes those responses itself.",
    "params": [
      {
        "name": "once",
        "type": "bool",
        "desc": "Whether to send one copy of the result. True by default."
      }
    ],
    "returns": "`bool`: tested for truthiness.",
    "notes": [
      "It runs once per tool call, but the first truthy answer in a request settles it. Returning false later in a batch has no effect.",
      "It never fires while MCP is switched off, or on a site without the Abilities API.",
      "A result whose text copy is empty keeps its structured copy regardless."
    ],
    "related": [
      "fluent_community/mcp/tools"
    ]
  },
  "fluent_community/announcement_email/hold": {
    "summary": "Stops an announcement email run before the recipients are queried, when you return true.",
    "details": "It runs inside the background job that mails an announcement. At that point the post and its in-app notification have been confirmed, and the recipient query has not run. A hold ends the job quietly: nothing is sent and nothing is rescheduled. Core does not retry, and it keeps no per-recipient record of who already got the email. A hold without a plan to resume drops the announcement for good.",
    "params": [
      {
        "name": "hold",
        "type": "bool",
        "desc": "Whether to stop the run. False by default."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The announcement post."
      },
      {
        "name": "lastSendUserId",
        "type": "int",
        "desc": "The last member mailed in the previous batch, 0 on the first batch."
      }
    ],
    "returns": "`bool`. Core tests it for truthiness.",
    "notes": [
      "It is consulted once per batch of 100 recipients, not once per announcement, so a hold part-way through pauses a send already in progress.",
      "To resume, re-schedule the job with the same post and the last member ID the filter was given. Resuming from zero mails everyone again.",
      "Declare three arguments to see which batch is being held."
    ],
    "related": [
      "fluent_community/announcement_email/recipients_query"
    ]
  },
  "fluent_community/announcement_email/recipients_query": {
    "summary": "Narrows who gets an announcement email.",
    "details": "The query already holds the rules that make an announcement safe to send. The member belongs to the announcement's space and is active in it. Their community profile is active. They have not turned off announcement emails, unless they turned them back on for this space. Those clauses are the access control. Add conditions to the query and return it. A listener that clears the conditions, or returns a new query, mails a private space's announcement to every WordPress user on the site. Each of those emails carries links built for its recipient.",
    "params": [
      {
        "name": "recipients",
        "type": "\\FluentCommunity\\Framework\\Database\\Orm\\Builder",
        "desc": "The recipient query."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The announcement post."
      }
    ],
    "returns": "`\\FluentCommunity\\Framework\\Database\\Orm\\Builder`. Core uses the returned query directly, so you must return it.",
    "notes": [
      "The query object is shared, so conditions added to it apply even if you do not return it. The return value replaces it, so a listener that returns nothing causes a fatal error.",
      "It is consulted once per batch of 100 recipients, so a condition that depends on the current time produces a different recipient set from batch to batch.",
      "Batching walks members by ascending ID, so adding an order or a limit of your own breaks the paging and can skip or repeat people."
    ],
    "related": [
      "fluent_community/announcement_email/hold"
    ]
  },
  "fluent_community/auth/password_toggle_enabled": {
    "summary": "Switches off the show-password button on the portal's own auth forms.",
    "details": "The default is true, and the plugin casts the result to bool. The second argument names the form being rendered: login, register, reset password or accept invitation. The filter affects only the server-rendered auth forms, not the portal app. It runs only when the plugin loads its own auth script. That happens when FluentAuth is not available, when the form is the signup form, or when an invitation is present.",
    "params": [
      {
        "name": "enabled",
        "type": "bool",
        "desc": "Whether the button is shown. True by default."
      },
      {
        "name": "targetForm",
        "type": "string",
        "desc": "`login`, `register`, `reset_password` or `accept_invitation`."
      }
    ],
    "returns": "`bool`, cast from whatever you return.",
    "notes": [
      "It does not fire on every auth screen. With FluentAuth in use, the login and password reset screens without an invitation do not load the script. There the filter never runs, so returning true cannot add a toggle.",
      "Declare two arguments to tell the forms apart; `accept_invitation` is reachable even though it is not one of the three form values a request may ask for."
    ]
  },
  "fluent_community/email_notification_settings": {
    "summary": "Filters the community's email settings: the sender identity, the footer, the digest schedule and the notification switches.",
    "details": "The array arrives with the stored values merged over the defaults. If the filter changes the footer, core rebuilds the footer HTML from the new value. Core remembers the result for the rest of the request, so a filter added after the first read has no effect.",
    "params": [
      {
        "name": "settings",
        "type": "array",
        "desc": "The email settings."
      }
    ],
    "returns": "`array`. Core uses it as returned. It does not limit the keys.",
    "notes": [
      "Filtered values can end up stored. The settings screen reads the filtered array as its starting point, so an administrator pressing Save writes the host's filtered values into the database. A host that overrides the sender identity should also tell the screen to hide those fields, through the settings response filter, or the fields stay editable and the save overwrites them.",
      "Adding a key here makes that key savable from the settings request; removing one makes it unsavable.",
      "The free plugin forces the powered-by line back on before this filter runs, so a filter can still switch it off. The licence check happens before the hook."
    ],
    "related": [
      "fluent_community/powered_by_text"
    ]
  },
  "fluent_community/media_limit_exempt": {
    "summary": "Exempts a member from the limit on how many images one post or comment may show.",
    "details": "By default site administrators and community moderators are exempt. A truthy return removes the limit for that member, and core then never reads `fluent_community/max_media_per_post`. The limit counts attached images and the images in the message text together. It is not a file size or storage limit.",
    "params": [
      {
        "name": "isExempt",
        "type": "bool",
        "desc": "Whether this member is exempt. True for admins and moderators."
      },
      {
        "name": "user",
        "type": "\\FluentCommunity\\App\\Models\\User|false",
        "desc": "The current member, or false when nobody is logged in."
      }
    ],
    "returns": "`bool`. Core tests it for truthiness.",
    "notes": [
      "Check the member before exempting. The argument is false for a logged-out request, so a listener that returns true without looking lifts the limit for every request that reaches these paths.",
      "Returning false removes the built-in exemption for administrators and moderators.",
      "The web paths drop over-limit images without a message, while the MCP tools refuse the call. The same decision has two different outcomes."
    ],
    "related": [
      "fluent_community/max_media_per_post"
    ]
  },
  "fluent_community/oembed_cache_ttl": {
    "summary": "Sets how long a successful link preview stays cached, in seconds.",
    "details": "The default is one day. Core casts the value to int, so a value of zero or less turns caching off. The filter runs before the cache is read, so it fires on a hit as well as a miss. It does not run when `fluent_community/remote_preview_pre_parse` has already returned a preview. It covers the oEmbed answer only. The fallback that reads page metadata caches separately, under a WordPress core filter. Core never caches a failed lookup.",
    "params": [
      {
        "name": "ttl",
        "type": "int",
        "desc": "Seconds to cache. One day by default."
      },
      {
        "name": "url",
        "type": "string",
        "desc": "The URL being previewed."
      }
    ],
    "returns": "`int`. Cast to int; zero or less turns the cache off.",
    "notes": [
      "Caching only happens on a site with a persistent object cache, so on a default install this filter changes nothing and every preview is fetched again.",
      "The cache key is the URL alone, so one member's preview is served to everyone. A long lifetime pins a third party's title, image and embed markup for that long, with no way for a member to clear it."
    ],
    "related": [
      "fluent_community/remote_preview_pre_parse"
    ]
  },
  "fluent_community/reaction_notification/enabled": {
    "summary": "Decides whether a reaction creates a notification for the author.",
    "details": "The default is true. Core casts the result to bool, so a string such as `no` is truthy and does not block. It runs once per reaction, for the one member who would get the notification. It runs after the reaction is stored and counted. So a `false` value blocks the notification only, never the reaction. It never runs when someone reacts to their own content.",
    "params": [
      {
        "name": "enabled",
        "type": "bool",
        "desc": "Whether to notify. True by default."
      },
      {
        "name": "recipientId",
        "type": "int",
        "desc": "The author who would get the notification."
      },
      {
        "name": "react",
        "type": "\\FluentCommunity\\App\\Models\\Reaction",
        "desc": "The new reaction."
      },
      {
        "name": "feed",
        "type": "\\FluentCommunity\\App\\Models\\Feed",
        "desc": "The post, or the post that holds the comment."
      },
      {
        "name": "comment",
        "type": "\\FluentCommunity\\App\\Models\\Comment|null",
        "desc": "The comment that got the reaction, or null for a reaction on a post."
      }
    ],
    "returns": "`bool`: cast from whatever you return.",
    "notes": [
      "Reactions have no email or push path. This filter controls only the in-app notification.",
      "Reactions after the first update one grouped notification and mark it unread again. A blocked reaction leaves that group untouched, and a later allowed one overwrites it with a newer count, so the blocked reaction vanishes from the summary.",
      "Declare five arguments, and do not type-hint the comment: it is null for a reaction on a post."
    ]
  },
  "fluent_community/remote_preview_pre_parse": {
    "summary": "Short-circuits a link preview lookup before any request leaves the site.",
    "details": "Return null to let the lookup go ahead. Every caller compares the result strictly against null. So any other value counts as handled, including false, an empty string or an empty array. What a non-null value means depends on the caller. The main parser returns your value to its caller as the preview. The iframe-thumbnail path reads only an `image` key from it. The block editor's preview proxy treats any non-null value as a refusal and answers 404. So a preview array also makes that proxy answer 404.",
    "params": [
      {
        "name": "pre",
        "type": "null|array|false|\\WP_Error",
        "desc": "Null to continue. Any other value counts as handled."
      },
      {
        "name": "url",
        "type": "string",
        "desc": "The URL being previewed."
      }
    ],
    "returns": "`null|array|false|\\WP_Error`: compared strictly against null.",
    "notes": [
      "An array returned here skips the sanitiser that the normal path applies. On a post save, FluentCommunity stores it as the post's preview and later renders it as HTML. Return only a title, image, description and URL, or run your own markup through the parser's sanitiser first. Untrusted markup returned here becomes stored markup.",
      "Saving one post can consult this several times: once for an attached media URL or iframe, once for the first link in the body, again from the thumbnail path, and once more for a player rebuild. Keep listeners free of side effects.",
      "Blocking here stops both the oEmbed lookup and the metadata fallback, but not the hard-coded thumbnail rewrites for the well-known video providers.",
      "A value returned here is never cached, so an expensive listener is consulted every time."
    ],
    "related": [
      "fluent_community/oembed_cache_ttl",
      "fluent_community/preview_metadata_pre_fetch"
    ]
  },
  "fluent_community/course_review/created": {
    "summary": "Fires when a review becomes visible on a course for the first time.",
    "details": "It marks a review going live, which is not always when the student saves it. A review held by content moderation fires nothing at save time. This hook fires later, when a moderator approves it, so it can arrive long after the student wrote it. The row, its status and the course's recomputed rating summary are written by the time it runs. It fires outside the per-course lock. While the review feature is switched off site-wide, a moderator can still change a status, but this hook stays silent.",
    "params": [
      {
        "name": "review",
        "type": "\\\\FluentCommunityPro\\\\App\\\\Modules\\\\CourseReview\\\\Models\\\\CourseReview",
        "desc": "The review. Its rating is in `priority` and exposed as `rating`."
      },
      {
        "name": "course",
        "type": "\\\\FluentCommunity\\\\Modules\\\\Course\\\\Model\\\\Course|null",
        "desc": "The course, or `null` when it was deleted in the meantime."
      }
    ],
    "related": [
      "fluent_community/course_review/updated",
      "fluent_community/course_review/deleted"
    ]
  },
  "fluent_community/course_review/updated": {
    "summary": "Fires when a visible review is saved again, or when a review that was live before is approved again.",
    "details": "One student edit can produce no event or one, at an unknown time. An edit that content moderation holds fires nothing until a moderator approves it. Approving again a held or hidden review that was live before fires it, even when nothing changed. A text-only edit does not refresh the course's rating summary. A listener that reads the average after this hook may see the old value.",
    "params": [
      {
        "name": "review",
        "type": "\\\\FluentCommunityPro\\\\App\\\\Modules\\\\CourseReview\\\\Models\\\\CourseReview",
        "desc": "The saved review."
      },
      {
        "name": "course",
        "type": "\\\\FluentCommunity\\\\Modules\\\\Course\\\\Model\\\\Course|null",
        "desc": "The course, or `null` when it was deleted in the meantime."
      }
    ],
    "related": [
      "fluent_community/course_review/created"
    ]
  },
  "fluent_community/course_review/deleted": {
    "summary": "Fires when a review that was once visible is deleted.",
    "details": "By the time it runs, the row is gone, its moderation reports are gone and the course's rating summary is recomputed. The model can still be read in memory. A review that was never visible (held from the moment it was written) fires nothing. The arguments differ from the other two review hooks: there is no course argument. Read the course from the review's `space_id`.",
    "params": [
      {
        "name": "review",
        "type": "\\\\FluentCommunityPro\\\\App\\\\Modules\\\\CourseReview\\\\Models\\\\CourseReview",
        "desc": "The deleted review, still readable in memory."
      }
    ],
    "notes": [
      "It is not fired by the bulk paths. Deleting a member, purging their content, or deleting a course removes reviews with a direct query and no hook, so anything mirroring reviews elsewhere will drift on those events."
    ],
    "related": [
      "fluent_community/course_review/created",
      "fluent_community/member/content_purged"
    ]
  },
  "fluent_community/member/content_purged": {
    "summary": "Fires once after a content purge of a member has finished.",
    "details": "Two flows start a purge. An administrator can ban a member and choose the content to delete; the member is blocked before the purge starts. When a WordPress user is deleted, core purges that user's posts. Large purges continue in Action Scheduler jobs, so the hook can fire in a later background request. It fires only after every row of every chosen type is deleted. A callback cannot stop or change the purge. Use it to clean up data that the purge does not know about. For example, Pro deletes the member's course reviews when posts were purged. The types are the merged set for the purge. A purge that was still running keeps its own types, so the set can be wider than one request asked for.",
    "params": [
      {
        "name": "userId",
        "type": "int",
        "desc": "The member whose content was deleted."
      },
      {
        "name": "types",
        "type": "string[]",
        "desc": "The kinds of content purged: `posts`, `comments`, `messages`, `course_progress`."
      }
    ],
    "notes": [
      "A purge that does not finish inside its time budget continues in a background job, so this can fire long after the request that started it, and never fires in that request at all.",
      "There is no matching hook for the start of a purge.",
      "A listener runs inside either the administrator's request or the queue runner, under the same time budget as the purge itself."
    ],
    "related": [
      "fluent_community/course_review/deleted"
    ]
  },
  "fluent_community/member/update_flag": {
    "summary": "Fires when an administrator sets or clears a member's moderation flag from the admin quick actions.",
    "details": "It fires only when the request contains `is_flagged`, and after the profile is saved. A callback cannot stop the update. Core stores nothing itself. Pro's moderation module writes the flag, and it listens only while content moderation is on. A flagged member's new posts and comments need approval. On a site without Pro, or with content moderation off, the request still reports success. The flag is never recorded.",
    "params": [
      {
        "name": "user",
        "type": "\\\\FluentCommunity\\\\App\\\\Models\\\\User",
        "desc": "The member being flagged or unflagged."
      },
      {
        "name": "isFlagged",
        "type": "bool",
        "desc": "`true` when the request asked for the flag. Core sets it from the exact string `yes`."
      }
    ],
    "notes": [
      "It fires at most once per request, and only when the request carried the flag field.",
      "The capability check lives in the endpoint, not here, so anything firing this action directly bypasses it.",
      "The profile-edit screen reaches the same state through a filter instead, so this state has two entry points of different kinds."
    ]
  },
  "fluent_community/default_members_per_page": {
    "summary": "Filters the page size that the portal's member lists start with.",
    "details": "The default is 24. The result is cast to an integer and clamped between 1 and 150. Zero, a negative number or a non-numeric value becomes 1, and a larger number becomes 150. The value goes to the portal app as a starting value. No query uses it directly.",
    "params": [
      {
        "name": "perPage",
        "type": "int",
        "desc": "Members per page. 24 by default."
      }
    ],
    "returns": "`int`: cast, then clamped to 1-150.",
    "notes": [
      "It is not a server-side limit. The member endpoint takes its page size from the request, clamped to the same ceiling, so a client can still ask for more and a caller outside the portal never sees this filter.",
      "It is consulted once per portal render and once per app-variables request."
    ]
  },
  "fluent_community/portal_content_pre_render": {
    "summary": "Fires inside the portal app container, so a listener can print a server-rendered first paint for the current route.",
    "details": "Vue's `mount()` empties this container before it renders. Only crawlers, and the browser before the app starts, see what you print here, so it does not need to match the Vue markup. The argument holds the resolved `route` and `model`, so you do not need to query for the same record again.",
    "related": [
      "fluent_community/portal_page_meta"
    ]
  },
  "fluent_community/portal_page_meta": {
    "summary": "Filters the resolved head meta of a portal page: `canonical_url`, `title`, `description` and `json_ld`.",
    "details": "Use it when your code knows something the handler does not. For example, a pre-renderer that paints `?page=N` of a space listing can point the canonical URL at that page instead of page one. The third argument holds the resolved `route` and `model`.",
    "related": [
      "fluent_community/portal_content_pre_render"
    ]
  },
  "fluent_community/emails/admin_list": {
    "summary": "Filters the list of built-in emails that Settings → Email Templates shows.",
    "details": "Every entry carries `key`, `title`, `group`, `roles`, `previewable`, `editable`, `customized` and `needs_attention`. Core sets the last three to `false`. Pro's email customizer sets them here: `editable` for an email it can edit, `customized` for one with a saved template, and `needs_attention` for a saved template that no longer validates. Use the filter to mark your own email as editable, or to take an email off the screen.",
    "returns": "The list of emails, as an array.",
    "related": [
      "fluent_community/emails/registry",
      "fluent_community/emails/preview_keys"
    ]
  },
  "fluent_community/emails/body": {
    "summary": "Replaces the body HTML of a built-in email, so you decide the order of its parts.",
    "details": "Return `null` to keep the built-in order: the intro, then the sections, then the activity footer. The second argument holds the rendered parts by key, with `intro` and `activity` among them, after any section filter removed a section. Pro's email customizer hooks this filter to build the body from the template an admin wrote. `EmailPreview::parts()` also hooks it at priority 99999 to read the parts without changing the body, so keep the value you receive if you do not replace it.",
    "returns": "The body HTML to use, or `null` for the built-in order.",
    "related": [
      "fluent_community/emails/text",
      "fluent_community/emails/part_settings"
    ]
  },
  "fluent_community/emails/part_settings": {
    "summary": "Chooses the options of one part of an email, for example the layout of the top posts in the weekly digest.",
    "details": "Return `[ option => value ]` for the part in the second argument. An option you do not set keeps its default, and a value that is not one of the choices of a choice option falls back to the default too. The parts and their options come from `partOptions()` on the email class, where each option is a `toggle` or a `choice`.",
    "returns": "An array of values, keyed by option name."
  },
  "fluent_community/emails/preview": {
    "summary": "Builds the admin preview of an email that core cannot build, such as an email from an add-on.",
    "details": "Core builds its own emails first and gives you the result as the first argument. Return a `BaseEmail` instance for your own key, and keep the value you received for every other key. Anything that is not a `BaseEmail` is dropped and the preview stays empty. The reader is the admin who asked for the preview. Add your key to `fluent_community/emails/preview_keys` as well, or no screen offers the preview.",
    "returns": "A `BaseEmail` instance, or the value you received.",
    "related": [
      "fluent_community/emails/preview_keys",
      "fluent_community/emails/admin_list"
    ]
  },
  "fluent_community/emails/preview_keys": {
    "summary": "Adds the keys of emails that can build a preview for the admin.",
    "details": "The list sets `previewable` in the email list, and the preview and test routes accept only the keys on it. Add your key here and build the email on `fluent_community/emails/preview`.",
    "returns": "The array of email keys.",
    "related": [
      "fluent_community/emails/preview"
    ]
  },
  "fluent_community/emails/text": {
    "summary": "Replaces one text of an email, such as the subject, the inbox preview text or a headline.",
    "details": "Return `null` or an empty string to keep the built-in text. Your text can carry smart tags such as `{{reader.first_name}}`: the plugin replaces them after the filter. The slot names come from `textSlots()` on the email class, where `subject` and `preheader` belong to the email and every other slot to a body part. A text the email already built for this record, such as a subject a course author wrote for one section, does not reach the filter.",
    "returns": "The text to use, or `null` to keep the built-in text.",
    "related": [
      "fluent_community/emails/body"
    ]
  },
  "fluent_community/member_name_error": {
    "summary": "Filters why the display name of a member cannot be saved.",
    "details": "Core refuses a name longer than 100 characters, and a name that holds a link, because names go into emails. Return an empty string to accept a name core refused, or your own message to refuse one it allowed. The message is shown to the member.",
    "returns": "The message that explains the refusal, or an empty string when the name is allowed.",
    "related": [
      "fluent_community/reserved_usernames"
    ]
  },
  "fluent_community/space_feed/will_notify_members": {
    "summary": "Decides whether a new post in a space makes an in-app notification for the active members of that space.",
    "details": "By default only a post by a community moderator, or by an admin or moderator of the space, does. Return `false` and the @everyone announcement email of the post is cancelled too, because that email needs this notification. Members who asked for new-post emails still get their normal email.",
    "returns": "`true` to notify the members of the space, `false` to skip the notification.",
    "related": [
      "fluent_community/feed/scheduling_everyone_tag",
      "fluent_community/email_notify_users_everyone_tag"
    ]
  },
  "fluent_community/bulk_members/can_create_wp_users": {
    "summary": "Decides whether the caller may create WordPress accounts for the members it imports or the certificates it issues.",
    "details": "The default is `current_user_can('create_users')`. The filter does not run at all unless the caller can also `list_users`, because a created row next to a failed row would show which addresses already have an account. Two paths ask this: bulk member import, and the \"create an account\" option of a manual certificate. A community manager or course manager role grants neither capability, so both paths refuse by default for those roles. Linking an existing account by email never asks.",
    "returns": "`true` to let the caller create accounts, `false` to refuse."
  }
}
