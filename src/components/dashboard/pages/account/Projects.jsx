import {
  ExternalLink,
  FolderOpen,
  RefreshCw,
  Trash2,
} from "lucide-react";

function Projects({
  projects,
  projectsFetched,
  fetchingProjects,
  deletingId,
  onFetchProjects,
  onDelete,
  onViewProject,
}) {
  return (
    <div>
      <div className="flex items-end justify-between">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            Your projects
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Manage your Prowlo projects.
          </p>
        </div>

        <button
          onClick={onFetchProjects}
          disabled={fetchingProjects}
          className="flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-medium text-orange-600 transition hover:border-orange-300 hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw
            className={`h-4 w-4 ${
              fetchingProjects ? "animate-spin" : ""
            }`}
          />

          {fetchingProjects
            ? "Fetching..."
            : projectsFetched
              ? "Refresh projects"
              : "Fetch my projects"}
        </button>
      </div>

      {projectsFetched && (
        <div className="mt-5 divide-y divide-black/10 border-y border-black/10">
          {projects.length === 0 ? (
            <div className="py-12 text-center">
              <FolderOpen className="mx-auto h-8 w-8 text-gray-300" />

              <p className="mt-3 font-medium text-gray-900">
                No projects yet
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Create a project to start tracking your website.
              </p>
            </div>
          ) : (
            projects.map((project) => (
              <div
                key={project.id}
                className="flex items-center justify-between py-5"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50">
                    <FolderOpen className="h-5 w-5 text-orange-500" />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate font-semibold text-gray-900">
                      {project.sitename}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Created{" "}
                      {new Date(
                        project.created_at
                      ).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="ml-4 flex shrink-0 items-center gap-2">
                  <button
                    onClick={() => onViewProject(project)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
                  >
                    <ExternalLink className="h-4 w-4" />
                    View
                  </button>

                  <button
                    onClick={() => onDelete(project.id)}
                    disabled={deletingId === project.id}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Trash2 className="h-4 w-4" />

                    {deletingId === project.id
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default Projects;