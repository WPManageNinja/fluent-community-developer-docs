---
title: Benchmarks
description: FluentCommunity response times measured at five community sizes on a 2 CPU, 4 GB server, and how to read them.
---

# Benchmarks

These results come from the earlier FluentCommunity docs. They show how response times grow with the number of members and posts. Your numbers will differ with your server, plugins and data, so use them to compare, not as a promise.

## Test Server

The tests ran on a managed VPS with:

- 2 vCPU
- 4 GB RAM
- SSD storage
- Nginx
- WordPress 6.x
- PHP 8.x

## Results

Each cell shows two times: the server execution time, then the total response time the browser saw. Both times are in milliseconds. The total includes the network and the request overhead.

| Scenario | Users | Posts | All Feeds | Space Posts | Members Index |
| --- | --- | --- | --- | --- | --- |
| Empty community | 0 | 0 | 1.2 / 360 ms | 1.7 / 328 ms | 1.3 / 344 ms |
| Growing community | 5,001 | 15,000 | 50.6 / 448 ms | 49.8 / 482 ms | 12.1 / 405 ms |
| Mid-size community | 10,001 | 30,000 | 92.6 / 501 ms | 60.1 / 754 ms | 21.8 / 425 ms |
| Large community | 30,001 | 50,000 | 175 / 600 ms | 126.1 / 563 ms | 61.0 / 547 ms |
| Very large community | 100,001 | 200,768 | 637 / 995 ms | 611.4 / 990 ms | 311.0 / 657 ms |

For example, with 30,001 users and 50,000 posts, the server built the All Feeds response in 175 ms, and the browser had it after 600 ms.

## Reading the Results

- The server time grows with the data. The network overhead stays about the same.
- The members index grows more slowly than the feeds, because it runs different queries.
- A community of a few thousand members runs well on a small VPS like the test server.
- When feeds, comments and reactions reach hundreds of thousands of rows, add an object cache such as Redis and move media to remote storage. See [Performance Optimization](/deployment/performance-optimization).

Is your portal slower than this table at a similar size? Check these first:

1. How many plugins load on portal requests.
2. Whether the Action Scheduler queue has a backlog.
3. Where media is stored.
