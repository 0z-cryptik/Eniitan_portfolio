import type { ProfileData } from "../types/types";
import { Email } from "./profileLinks/email";
import { Github } from "./profileLinks/github";
import { LinkedIn } from "./profileLinks/linkedIn";
import { Twitter } from "./profileLinks/twitter";

export function Header({ profile }: { profile: ProfileData }) {
  return (
    <header className="pb-6 border-b border-slate-900 space-y-6">
      <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-100 font-sans">
        {profile?.full_name}
      </h1>

      <p className="text-xs sm:text-sm md:text-base text-slate-400 leading-relaxed whitespace-pre-line font-sans wrap-break-words max-w-4xl">
        {profile?.about_me}
      </p>

      <div className="mt-4 flex flex-wrap items-center md:gap-3 gap-2">
        {profile?.email && <Email email={profile.email} />}
        {profile?.github_url && <Github github={profile.github_url} />}
        {profile?.linkedin_url && (
          <LinkedIn linkedIn={profile.linkedin_url} />
        )}
        {profile?.twitter_url && <Twitter twitter={profile.twitter_url} />}
      </div>
    </header>
  );
}
