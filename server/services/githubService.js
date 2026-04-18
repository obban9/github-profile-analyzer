const axios = require('axios');

const GITHUB_API = 'https://api.github.com';

const headers = {
  Accept: 'application/vnd.github+json',
  ...(process.env.GITHUB_TOKEN && process.env.GITHUB_TOKEN !== 'your_github_personal_access_token_here'
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

/**
 * Fetch basic profile info for a GitHub user
 */
const fetchProfile = async (username) => {
  const res = await axios.get(`${GITHUB_API}/users/${username}`, { headers });
  return res.data;
};

/**
 * Fetch all public repositories (handles pagination up to 100)
 */
const fetchRepos = async (username) => {
  const res = await axios.get(`${GITHUB_API}/users/${username}/repos`, {
    headers,
    params: { per_page: 100, sort: 'updated' },
  });
  return res.data;
};

/**
 * Aggregate language bytes across all repos
 * Returns object like: { JavaScript: 45000, Python: 12000, ... }
 */
const fetchLanguages = async (repos) => {
  const languageMap = {};

  const requests = repos
    .filter((repo) => repo.language) // skip repos with no language
    .slice(0, 15) // limit to avoid rate limiting
    .map((repo) =>
      axios
        .get(repo.languages_url, { headers, timeout: 5000 })
        .then((res) => {
          Object.entries(res.data).forEach(([lang, bytes]) => {
            languageMap[lang] = (languageMap[lang] || 0) + bytes;
          });
        })
        .catch(() => {}) // silently ignore individual failures
    );

  await Promise.all(requests);
  return languageMap;
};

module.exports = { fetchProfile, fetchRepos, fetchLanguages };
