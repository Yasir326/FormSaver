import { Alert } from "@mui/material";
import Projects from "@/components/formsaver/screens/Projects";
import { listProjects, type ProjectRow } from "@/lib/projects";

export default async function ProjectsPage() {
  let projects: ProjectRow[] = [];
  let errorMessage: string | null = null;

  try {
    projects = await listProjects();
  } catch (error) {
    errorMessage =
      error instanceof Error ? error.message : "Could not load projects.";
  }

  return (
    <>
      {errorMessage ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errorMessage}
        </Alert>
      ) : null}
      <Projects initialProjects={projects} />
    </>
  );
}
