import { useState, useEffect } from "react";

export function useGitHubData() {
  const [data, setData] = useState({ commits: 0, repos: 0, loading: true });

  useEffect(() => {
    async function fetchGitHubData() {
      try {
        const res = await fetch('/api/github');
        const result = await res.json();
        setData({
          commits: result.commits || 240,
          repos: result.repos || 12,
          loading: false
        });
      } catch (error) {
        setData({ commits: 240, repos: 12, loading: false });
      }
    }
    fetchGitHubData();
  }, []);

  return data;
}