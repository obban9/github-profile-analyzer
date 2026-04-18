const User = require('../models/User');
const { fetchProfile, fetchRepos, fetchLanguages } = require('../services/githubService');

const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

/**
 * Compute a profile score based on GitHub activity.
 * Formula: (repos × 2) + (stars × 3) + (followers × 4) + (forks × 1)
 * Score is capped at 1000 for display purposes.
 */
const computeScore = (profile, repos) => {
  const totalStars = repos.reduce((acc, r) => acc + r.stargazers_count, 0);
  const totalForks = repos.reduce((acc, r) => acc + r.forks_count, 0);

  const raw =
    (profile.public_repos || 0) * 2 +
    totalStars * 3 +
    (profile.followers || 0) * 4 +
    totalForks * 1;

  return Math.min(raw, 1000);
};

/**
 * GET /api/user/:username
 * Returns full profile, repos, language distribution, and computed score.
 * Serves from MongoDB cache if data was fetched within the last hour.
 */
const getUserData = async (req, res) => {
  const { username } = req.params;

  if (!username || username.trim() === '') {
    return res.status(400).json({ error: 'Username is required' });
  }

  const normalizedUsername = username.toLowerCase().trim();

  try {
    // --- Try cache first ---
    let cached = null;
    try {
      cached = await User.findOne({ username: normalizedUsername });
    } catch (_dbErr) {
      // DB might be unavailable — proceed without cache
    }

    if (cached) {
      const age = Date.now() - new Date(cached.lastFetched).getTime();
      if (age < CACHE_TTL_MS) {
        return res.json({
          source: 'cache',
          profile: cached.profileData,
          repos: cached.repos,
          languages: cached.languages,
          score: cached.score,
        });
      }
    }

    // --- Fetch fresh data from GitHub ---
    let profile, repos, languages;

    try {
      [profile, repos] = await Promise.all([
        fetchProfile(normalizedUsername),
        fetchRepos(normalizedUsername),
      ]);
      languages = await fetchLanguages(repos);
    } catch (apiErr) {
      if (apiErr.response?.status === 404) {
        return res.status(404).json({ error: `GitHub user "${username}" not found.` });
      }
      if (apiErr.response?.status === 403) {
        return res.status(429).json({ error: 'GitHub API rate limit exceeded. Please add a GitHub token.' });
      }
      throw apiErr;
    }

    const score = computeScore(profile, repos);

    // --- Process repos for the response ---
    const processedRepos = repos.map((r) => ({
      id: r.id,
      name: r.name,
      description: r.description,
      html_url: r.html_url,
      stargazers_count: r.stargazers_count,
      forks_count: r.forks_count,
      language: r.language,
      updated_at: r.updated_at,
      topics: r.topics,
    }));

    // --- Save / update cache ---
    try {
      await User.findOneAndUpdate(
        { username: normalizedUsername },
        {
          username: normalizedUsername,
          profileData: profile,
          repos: processedRepos,
          languages,
          score,
          lastFetched: new Date(),
        },
        { upsert: true, new: true }
      );
    } catch (_dbErr) {
      // Non-fatal — respond even if caching fails
    }

    return res.json({
      source: 'api',
      profile,
      repos: processedRepos,
      languages,
      score,
    });
  } catch (err) {
    console.error('❌ getUserData error:', err.message);
    return res.status(500).json({ error: 'Internal server error. Please try again.' });
  }
};

module.exports = { getUserData };
