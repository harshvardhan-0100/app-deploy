require('dotenv').config()

const express = require('express');
const app = express();
const port = 3000;

const githubData = {
  "login": "harshvardhan-0100",
  "id": 251228102,
  "node_id": "U_kgDODvlvxg",
  "avatar_url": "https://avatars.githubusercontent.com/u/251228102?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/harshvardhan-0100",
  "html_url": "https://github.com/harshvardhan-0100",
  "followers_url": "https://api.github.com/users/harshvardhan-0100/followers",
  "following_url": "https://api.github.com/users/harshvardhan-0100/following{/other_user}",
  "gists_url": "https://api.github.com/users/harshvardhan-0100/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/harshvardhan-0100/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/harshvardhan-0100/subscriptions",
  "organizations_url": "https://api.github.com/users/harshvardhan-0100/orgs",
  "repos_url": "https://api.github.com/users/harshvardhan-0100/repos",
  "events_url": "https://api.github.com/users/harshvardhan-0100/events{/privacy}",
  "received_events_url": "https://api.github.com/users/harshvardhan-0100/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Harsh Vardhan Rajput",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 13,
  "public_gists": 0,
  "followers": 9,
  "following": 9,
  "created_at": "2025-12-23T19:45:02Z",
  "updated_at": "2026-11-20T11:01:49Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!');
});


app.get('/instagram', (req, res) => {
  res.send('diegoforlan909');
})

app.get('/login', (req, res) => {
  res.send('<h1>please login to our page</h1>')
})

app.get('/youtube', (req, res) => {
  res.send('<h2>Chai aur Code</h2>')
})

app.get('/github', (req, res) => {
  const githubData = {
    "login": "harshvardhan-0100",
    "id": 251228102,
    "node_id": "U_kgDODvlvxg",
    "avatar_url": "https://avatars.githubusercontent.com/u/251228102?v=4",
    "gravatar_id": "",
    "url": "https://api.github.com/users/harshvardhan-0100",
    "html_url": "https://github.com/harshvardhan-0100",
    "followers_url": "https://api.github.com/users/harshvardhan-0100/followers",
    "following_url": "https://api.github.com/users/harshvardhan-0100/following{/other_user}",
    "gists_url": "https://api.github.com/users/harshvardhan-0100/gists{/gist_id}",
    "starred_url": "https://api.github.com/users/harshvardhan-0100/starred{/owner}{/repo}",
    "subscriptions_url": "https://api.github.com/users/harshvardhan-0100/subscriptions",
    "organizations_url": "https://api.github.com/users/harshvardhan-0100/orgs",
    "repos_url": "https://api.github.com/users/harshvardhan-0100/repos",
    "events_url": "https://api.github.com/users/harshvardhan-0100/events{/privacy}",
    "received_events_url": "https://api.github.com/users/harshvardhan-0100/received_events",
    "type": "User",
    "user_view_type": "public",
    "site_admin": false,
    "name": "Harsh Vardhan Rajput",
    "company": null,
    "blog": "",
    "location": null,
    "email": null,
    "hireable": null,
    "bio": null,
    "twitter_username": null,
    "public_repos": 13,
    "public_gists": 0,
    "followers": 9,
    "following": 9,
    "created_at": "2025-12-23T19:45:02Z",
    "updated_at": "2026-11-20T11:01:49Z"
  }
  res.json(githubData);
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`);
});