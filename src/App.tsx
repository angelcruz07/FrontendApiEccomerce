import { UserTable } from "./users/components/UserTable";

function App() {
  return (
    <>
      <h1 className="7xl">Gestión de usuarios</h1>
      <p>
        Administra usuarios del sistema con operaciones de creación, edición y
        eliminación.
      </p>

      <UserTable />
    </>
  );
}

export default App;
