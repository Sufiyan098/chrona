"use client";

type ResumeActivity = {
  source_url?: string | null;
};

export default function ResumeProject({
  projectId,
}: {
  projectId: string;
}) {
  const resumeProject = async () => {
    const res = await fetch(`/api/projects/${projectId}/resume`);
    const data: { resume?: ResumeActivity[] } = await res.json();

    data.resume?.forEach((activity) => {
      if (activity.source_url) {
        window.open(activity.source_url, "_blank", "noopener,noreferrer");
      }
    });
  };

  return (
    <button
      onClick={resumeProject}
      className="rounded-xl bg-white px-4 py-2 text-black"
    >
      Resume Project
    </button>
  );
}
