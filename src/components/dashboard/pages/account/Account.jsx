import { useEffect, useState } from "react";

import { getCurrentUser } from "../../../../services/auth";
import { getScripts, deleteScript } from "../../../../services/script";

import AccountInfo from "./AccountInfo";
import Projects from "./Projects";
import ScriptModal from "./ScriptModal";
import DeleteProjectModal from "./DeleteModal";

function Account() {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);

  const [loading, setLoading] = useState(true);
  const [fetchingProjects, setFetchingProjects] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [projectsFetched, setProjectsFetched] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectToDelete, setProjectToDelete] = useState(null);

  useEffect(() => {
    async function loadUser() {
      try {
        const data = await getCurrentUser();
        setUser(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  async function handleFetchProjects() {
    setFetchingProjects(true);

    try {
      const data = await getScripts();

      setProjects(data);
      setProjectsFetched(true);
    } catch (error) {
      console.error(error);
    } finally {
      setFetchingProjects(false);
    }
  }

  async function handleDelete() {
    if (!projectToDelete) return;

    const id = projectToDelete.id;

    setDeletingId(id);

    try {
      await deleteScript(id);

      setProjects((currentProjects) =>
        currentProjects.filter((project) => project.id !== id)
      );

      setProjectToDelete(null);

      if (selectedProject?.id === id) {
        setSelectedProject(null);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setDeletingId(null);
    }
  }

  if (loading) {
    return (
      <div className="text-gray-500">
        Loading account...
      </div>
    );
  }

  return (
    <>
      <div className="max-w-3xl">
        <h2 className="text-2xl font-semibold">
          Account
        </h2>

        <AccountInfo user={user} />

        <div className="my-10 border-t border-black/10" />

        <Projects
          projects={projects}
          projectsFetched={projectsFetched}
          fetchingProjects={fetchingProjects}
          deletingId={deletingId}
          onFetchProjects={handleFetchProjects}
          onDelete={setProjectToDelete}
          onViewProject={setSelectedProject}
        />
      </div>

      {selectedProject && (
        <ScriptModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {projectToDelete && (
        <DeleteProjectModal
          project={projectToDelete}
          onClose={() => setProjectToDelete(null)}
          onConfirm={handleDelete}
          deleting={deletingId === projectToDelete.id}
        />
      )}
    </>
  );
}

export default Account;