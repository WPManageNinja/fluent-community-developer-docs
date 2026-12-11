---
title: "Toggle Review Helpful"
description: "Marks a published review as helpful for the caller, or takes the mark away again, and returns the new count."
outline: false
aside: false
---

Marks a published review as helpful for the caller, or takes the mark away again, and returns the new count.

The response carries `helpful`, the state after the call, and `count`, recounted from the vote rows. The count is written to the review without a new `updated_at`, so the change does not look like an edit by the student, and the rating of the course is not recounted.

## Endpoint

- **Method:** `POST`
- **Path:** `/courses/{course_id}/reviews/{review_id}/helpful`
- **Edition:** <span class="pro-badge">PRO</span>
- **Controller:** `FluentCommunityPro\App\Modules\CourseReview\Http\Controllers\CourseReviewController@toggleHelpful`
- **Route source:** `fluent-community-pro/app/Modules/CourseReview/Http/course_review_api.php:13`

- Requires FluentCommunity Pro with the course reviews module.
- The caller must be signed in, must have full read access to the reviews of the course, and cannot mark their own review. Each of these gives 403.
- Only a published review takes votes. A review that a moderator held or hid in the meantime gives 409.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="toggleReviewHelpful" specUrl="/openapi/public/course-reviews/toggle-review-helpful.json" />
