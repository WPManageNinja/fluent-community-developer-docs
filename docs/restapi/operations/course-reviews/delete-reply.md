---
title: "Delete Reply"
description: "Deletes the course admin's reply to one review."
outline: false
aside: false
---

Deletes the course admin's reply to one review.

Course admins only. The delete runs under the per-course lock, so it never lands between the read and the write of a reply that is being edited. The review itself is not changed. The call succeeds when there is no reply to delete.

## Endpoint

- **Method:** `DELETE`
- **Path:** `/courses/{course_id}/reviews/{review_id}/reply`
- **Edition:** <span class="pro-badge">PRO</span>
- **Controller:** `FluentCommunityPro\App\Modules\CourseReview\Http\Controllers\CourseReviewController@deleteReply`
- **Route source:** `fluent-community-pro/app/Modules/CourseReview/Http/course_review_api.php:12`

- The reply row is removed, not hidden. Nothing can be recovered.
- No action fires on a delete.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="deleteReply" specUrl="/openapi/public/course-reviews/delete-reply.json" />
