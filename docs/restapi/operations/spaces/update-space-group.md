---
title: "Update Space Group"
description: "Updates the title, description and expansion behaviour of a space group."
outline: false
aside: false
---

Updates the title, description and expansion behaviour of a space group.

`title` is required and must not collide with any other space record title. `description` and `settings.always_show_spaces` are optional: a field left out keeps its stored value, and an empty `description` clears it. The slug cannot be changed here.

## Endpoint

- **Method:** `PUT`
- **Path:** `/spaces/space_groups/{id}`
- **Edition:** Core
- **Controller:** `SpaceController@updateSpaceGroup`
- **Route source:** `fluent-community/app/Http/Routes/api.php:40`
- **Controller source:** `fluent-community/app/Http/Controllers/SpaceController.php`

- Requires community-admin or course-admin access, or the admin role in the space named by `space_id`.
- In FluentCommunity 2.17.0 and earlier, leaving out `description` clears the stored description. On those versions, send the current description with every update.

::: tip Live sample
The request and response below were recorded against a running FluentCommunity install and then anonymised — member names, emails, avatars and post content are fictional, and long collections are trimmed to a few entries.
:::

<OAOperation operationId="updateSpaceGroup" specUrl="/openapi/public/spaces/update-space-group.json" />
