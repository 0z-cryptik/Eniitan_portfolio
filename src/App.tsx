import { useEffect, useState } from "react";
import type { ProfileData, ProjectData } from "./types/types";
import { MySkills } from "./components/profileSkills/profileSkills";
import { ProjectList } from "./components/projects/projects";
import { ErrorPage } from "./components/error";
import { Loader } from "./components/loader";
import { Header } from "./components/header";
import { isolateFetchError } from "./helperFuncs/isolateFetchError";

function App() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDetails() {
      try {
        const [profileRes, projectsRes] = await Promise.all([
          fetch(`${import.meta.env.VITE_SERVER_URL}/api/profile/1`),
          fetch(
            `${import.meta.env.VITE_SERVER_URL}/api/profile/1/projects`
          )
        ]);

        if (!profileRes.ok || !projectsRes.ok) {
          throw new Error("Failed to fetch data from server.");
        }

        const profileData: ProfileData = await profileRes.json();
        const projectsData: ProjectData[] = await projectsRes.json();

        if (!profileData) {
          throw new Error("Profile data is missing from server response.");
        }

        const filteredProjectData = projectsData.filter((project) => project.show_on_cv)

        setProfile(profileData);
        setProjects(filteredProjectData);
      } catch (err: any) {
        console.error("Data loading error:", err);
        setError(isolateFetchError(err));
      } finally {
        setLoading(false);
      }
    }
    fetchDetails();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error || !profile) {
    return <ErrorPage error={error || "Profile data is missing."} />;
  }

  return (
    <main className="bg-black text-white h-screen overflow-y-scroll">
      <div className="md:w-3/4 w-[90%] mx-auto pt-12">
        <Header profile={profile} />
        <div className=" border-b border-slate-900 pb-6">
          <MySkills skills={profile?.skills} />
        </div>
        <div className="mt-6">
          <div className="flex items-baseline gap-2.5 mb-6">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-100 font-sans">
              Projects
            </h2>
            <span className="text-xs sm:text-sm font-mono text-slate-500 font-normal">
              ({projects?.length})
            </span>
          </div>
          <ProjectList projects={projects} />
        </div>
      </div>
    </main>
  );
}

export default App;
