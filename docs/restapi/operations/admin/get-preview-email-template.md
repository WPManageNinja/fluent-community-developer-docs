---
title: "Get Preview Email Template"
description: "Builds one built-in email from the newest content of the site and returns its subject, inbox preview text and HTML."
outline: false
aside: false
---

Builds one built-in email from the newest content of the site and returns its subject, inbox preview text and HTML.

Use `role` to pick the reader wording of an email that has roles, for example `post_author` on the comment email; leave it out for the default wording. The response carries `subject`, `preheader`, `html` and `notice`. When the site has nothing to build the email from, `html` is empty and `notice` says what is missing.

## Endpoint

- **Method:** `GET`
- **Path:** `/admin/email-templates/{emailKey}/preview`
- **Edition:** Core
- **Controller:** `AdminController@previewEmailTemplate`
- **Route source:** `fluent-community/app/Http/Routes/api.php:114`
- **Controller source:** `fluent-community/app/Http/Controllers/AdminController.php`

- Requires the `AdminPolicy` permission.
- The key must be in the email registry and must have a preview. Any other key gives 404.
- Nothing is sent. The email is rendered for the response only.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="getPreviewEmailTemplate" specUrl="/openapi/public/admin/get-preview-email-template.json" />
