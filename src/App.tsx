import { useState } from "react";
import type { ProfileData, ProjectData } from "./types/types";

function App() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchDetails(){
    try{
      const [profileRes, projectsRes] = await Promise.all([
        fetch("http://localhost:3000/api/profile/1"),
        fetch("http://localhost:3000/api/profile/1/projects")
      ]);

      if (!profileRes.ok || !projectsRes.ok) {
        throw new Error("Failed to fetch data from server.");
      }

      const profileData: ProfileData = await profileRes.json();
      const projectsData: ProjectData[] = await projectsRes.json();

      setProfile(profileData);
      setProjects(projectsData);
    }catch (err: any) {
      console.error("Data loading error:", err);
      setError(err.message || "Failed to sync with API database.");
    } finally {
      setLoading(false);
    }
  }
  return <main>
    Placeholder
  </main>
}

export default App;
