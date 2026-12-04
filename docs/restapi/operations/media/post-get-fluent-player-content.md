---
title: "Post Get Fluent Player Content"
description: "Renders the FluentPlayer markup for one media item, as the POST twin of the GET route."
outline: false
aside: false
---

Renders the FluentPlayer markup for one media item, as the POST twin of the GET route.

The two routes run the same method and return the same payload. POST exists so the title and the URLs travel in the body: a firewall such as BBQ inspects a query string and blocks a long one. A `media_id` that resolves to a stored media row is access-checked against its parent post, and an empty `html` string comes back when the caller may not view it. An id that matches nothing is treated as an external embed, and the player is built from the allowlisted `url`, `title`, `image`, `provider` and `type` values only.

## Endpoint

- **Method:** `POST`
- **Path:** `/fluent-player/video-content/{media_id}`
- **Edition:** Core
- **Controller:** `MediaController@getFluentPlayerContent`
- **Route source:** `fluent-community/Modules/Integrations/FluentPlayer/Http/player_api.php:16`
- **Controller source:** `fluent-community/Modules/Integrations/FluentPlayer/Http/Controllers/MediaController.php`

- Failure is signalled by an empty `html` string with a 200 status, not by an HTTP error.
- Returns empty markup when FluentPlayer is not installed.
- `settings` and `layers` sent by the caller are ignored, because they would let a caller inject shortcode layers into the renderer.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="postGetFluentPlayerContent" specUrl="/openapi/public/media/post-get-fluent-player-content.json" />
