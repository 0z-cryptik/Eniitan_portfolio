import { useEffect, useState } from "react";
import type { ProfileData, ProjectData } from "./types/types";
import { Grid } from "react-loader-spinner";
import { Email } from "./components/profileLinks/email";
import { Github } from "./components/profileLinks/github";
import { Twitter } from "./components/profileLinks/twitter";
import { LinkedIn } from "./components/profileLinks/linkedIn";
import { MySkills } from "./components/profileSkills/profileSkills";
import { ProjectList } from "./components/projects/projects";

function App() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDetails() {
      try {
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
      } catch (err: any) {
        console.error("Data loading error:", err);
        setError(err.message || "Failed to sync with API database.");
      } finally {
        setLoading(false);
      }
    }
    fetchDetails();
  }, []);

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="bg-red-950/50 border border-red-500/50 text-red-200 p-6 rounded-xl max-w-md text-center">
          <p className="font-bold mb-2">Fetch Error</p>
          <p className="text-sm text-red-400">{error}</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <main className="w-screen h-screen flex items-center justify-center bg-black">
        <Grid
          visible={true}
          height="80"
          width="80"
          color="#ffff"
          ariaLabel="grid-loading"
          radius="12.5"
          wrapperStyle={{}}
          wrapperClass="grid-wrapper"
        />
      </main>
    );
  }

  return (
    <main className="bg-black text-white h-screen overflow-y-scroll">
      <div className="md:w-3/4 w-[90%] mx-auto pt-12">
        <header className="pb-6 border-b border-slate-900 space-y-6">
          {/* Name / Heading */}
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-100 font-sans">
            {profile?.full_name}
          </h1>

          {/* About Me / Bio */}
          <p className="text-xs sm:text-sm md:text-base text-slate-400 leading-relaxed whitespace-pre-line font-sans wrap-break-words max-w-4xl">
            {profile?.about_me}
          </p>
          <div className="mt-4 flex flex-wrap items-center md:gap-3 gap-2">
            <Email email={profile.email} />
            <Github github={profile.github_url} />
            <LinkedIn linkedIn={profile.linkedin_url} />
            {profile.twitter_url && (
              <Twitter twitter={profile.twitter_url} />
            )}
          </div>
        </header>

        <div className=" border-b border-slate-900 pb-6">
          <MySkills skills={profile.skills} />
        </div>
        <div className="mt-6">
          <div className="flex items-baseline gap-2.5 mb-6">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-100 font-sans">
              Projects
            </h2>
            <span className="text-xs sm:text-sm font-mono text-slate-500 font-normal">
              ({projects.length})
            </span>
          </div>

          <ProjectList projects={projects} />
        </div>
      </div>
    </main>
  );
}

export default App;
