---
title: "Post Unpublish Review"
description: "Hides one published review and records a moderator report for it."
outline: false
aside: false
---

Hides one published review and records a moderator report for it.

Moderators only. The checks, the report and the hide share one course lock, so nothing can slip in between. The endpoint refuses a review that is already held or hidden, and one that has open member reports, with 409. A review that no longer exists returns 404. The new report carries the total number of reports for that review, and every existing row for the review is updated to the same total, so the moderation queue shows one number.

## Endpoint

- **Method:** `POST`
- **Path:** `/admin/course-reviews/{review_id}/unpublish`
- **Edition:** <span class="pro-badge">PRO</span>
- **Controller:** `FluentCommunityPro\App\Modules\CourseReview\Http\Controllers\CourseReviewAdminController@unpublishReview`
- **Route source:** `fluent-community-pro/app/Modules/CourseReview/Http/course_review_api.php:29`

- The review is hidden from the course, and the course rating is recalculated without it.
- The report is created with the `pending` status under the moderator's own user id.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="postUnpublishReview" specUrl="/openapi/public/course-reviews/post-unpublish-review.json" />
