---
title: "Post Preview Email Template"
description: "Same preview as the GET route, with the unsaved settings of the Email Design tab applied to this render."
outline: false
aside: false
---

Same preview as the GET route, with the unsaved settings of the Email Design tab applied to this render.

Put the unsaved fields in `design`: `logo`, `email_footer`, `disable_powered_by`, `email_button_color`, `email_corners`, `email_background` and `email_background_color`. The plugin cleans them the way a save cleans them, uses them for this render, and then drops them. Other fields in `design` are ignored. This route exists because a footer can be too long for a URL.

## Endpoint

- **Method:** `POST`
- **Path:** `/admin/email-templates/{emailKey}/preview`
- **Edition:** Core
- **Controller:** `AdminController@previewEmailTemplate`
- **Route source:** `fluent-community/app/Http/Routes/api.php:116`
- **Controller source:** `fluent-community/app/Http/Controllers/AdminController.php`

- Requires the `AdminPolicy` permission.
- The key must be in the email registry and must have a preview. Any other key gives 404.
- Nothing is saved and nothing is sent.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="postPreviewEmailTemplate" specUrl="/openapi/public/admin/post-preview-email-template.json" />
