import { UserTable } from "./users/components/UserTable";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function App() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold">Gestión de Usuarios</CardTitle>
            <CardDescription>
              Administra usuarios del sistema con operaciones de creación, edición y eliminación.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UserTable />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default App;
