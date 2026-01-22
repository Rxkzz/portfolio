import { NextResponse } from 'next/server';

export async function GET() {
  const username = 'Rxkzz';
  const token = process.env.GITHUB_TOKEN;

  const fetchOptions: RequestInit = {
    headers: token ? { Authorization: `token ${token}` } : {},
    next: { revalidate: 3600 }, 
  };

  try {
    
    const reposRes = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100&type=owner`, 
      fetchOptions
    );
    
    if (!reposRes.ok) throw new Error('Failed to fetch repos');
    const repos = await reposRes.json();

    
    const commitPromises = repos.map(async (repo: any) => {
      try {
        const statsRes = await fetch(
          `https://api.github.com/repos/${username}/${repo.name}/stats/participation`,
          fetchOptions
        );
        
       
        if (statsRes.status === 202) return 0;
        if (!statsRes.ok) return 0;

        const stats = await statsRes.json();
        
        return stats.owner ? stats.owner.reduce((a: number, b: number) => a + b, 0) : 0;
      } catch {
        return 0;
      }
    });

    const commitCounts = await Promise.all(commitPromises);
    const totalCommits = commitCounts.reduce((a, b) => a + b, 0);

    return NextResponse.json({
      commits: totalCommits > 0 ? totalCommits : 240, 
      repos: repos.length || 12
    });

  } catch (error) {
    console.error('GitHub API Error:', error);

    return NextResponse.json({ commits: 240, repos: 12 });
  }
}