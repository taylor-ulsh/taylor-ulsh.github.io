# ulsh.dk - Personal Homepage as a SQL Query
> treating myself like a database  
> available at [ulsh.dk](https://ulsh.dk)

[![Screenshot of website](assets/readme-screenshot.png)](https://ulsh.dk)

## Introduction

I like turning business questions into queries, so my homepage is built around SQL, including:
* a small SQL window that "queries" me and returns a results table
* section labels written as queries, such as `SELECT * FROM projects;`
* separate About, Projects and Contact pages, each with its own SQL touch:
  * About runs `DESCRIBE taylor;` and shows the results next to my photo
  * Projects shows what I'm building as cards with status badges and tags, which come in one by one like rows from a query, with a row count that updates itself
  * Contact puts the form in a `messages.sql` window, and a sent message reports "1 row inserted"
* Danish and English versions that follow your browser language and remember your choice (using the LocalStorage API)
* a layout that works on phones, with a menu button instead of a crowded header
* plain HTML, CSS and JavaScript, with no framework

### fun stuff to try

* run the query again using the `▶ Run` button in the SQL window
* switch languages using `DA | EN`
* query a page that doesn't exist, such as [ulsh.dk/nope](https://ulsh.dk/nope)
* add a row to `messages` using the contact form
* play the cat game on the [projects page](https://ulsh.dk/projects/)

## Status

Live and still changing. Next up is the SQL mystery game. The cat game, Pet at Your Own Risk, has its own repository ([taylor-ulsh/cats](https://github.com/taylor-ulsh/cats)). The projects page also links to [jervad.dk](https://jervad.dk), a website I built for my in-laws.
