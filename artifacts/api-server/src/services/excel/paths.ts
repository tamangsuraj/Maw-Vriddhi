import path from "path";

// At runtime the server is started from `artifacts/api-server`.
// The Excel files live at `<workspace-root>/data`, i.e. two levels up.

export function getWorkspaceRoot() {
  return path.resolve(process.cwd(), "..", "..");
}

export function getDataDir() {
  return path.resolve(getWorkspaceRoot(), "data");
}

export function resolveDataFile(fileName: string) {
  return path.resolve(getDataDir(), fileName);
}

