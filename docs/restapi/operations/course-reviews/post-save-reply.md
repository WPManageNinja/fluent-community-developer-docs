---
title: "Post Save Reply"
description: "Saves the course admin's public reply to one review, and returns the reply with its author profile."
outline: false
aside: false
---

Saves the course admin's public reply to one review, and returns the reply with its author profile.

Course admins only: a member who wrote the review cannot reply to it. A review holds one reply, so a second call edits the reply instead of adding another. The reply is stored in `fcom_post_comments` under `type = course_review_reply`, with the review in `post_id`, and the message is rendered from Markdown to sanitised HTML. The work runs under the per-course lock and re-reads the review inside it, so a review a moderator hides at the same moment gets no public reply.

## Endpoint

- **Method:** `POST`
- **Path:** `/courses/{course_id}/reviews/{review_id}/reply`
- **Edition:** <span class="pro-badge">PRO</span>
- **Controller:** `FluentCommunityPro\App\Modules\CourseReview\Http\Controllers\CourseReviewController@saveReply`
- **Route source:** `fluent-community-pro/app/Modules/CourseReview/Http/course_review_api.php:11`

- `message` is required and is capped at 5000 characters.
- A reply to a review that is not published, or on a course whose reviews are off, returns 409.
- The first save fires `fluent_community/course_review/replied`. An edit fires nothing.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="postSaveReply" specUrl="/openapi/public/course-reviews/post-save-reply.json" />
