import { useProveedor } from './Hooks/useProveedor';
import FormularioProveedor from './Components/FormularioProveedor';
import ListaProveedores from './Components/ListaProveedores';

export default function App() {
  const { proveedores, formData, isEditing, handleChange, handleSubmit, handleEdit, handleDelete, resetForm } = useProveedor();

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 border-b border-slate-200 pb-5">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Sistema de Suministros - Alejandro</h1>
          <p className="mt-2 text-sm text-slate-600">Gestión de proveedores locales integrada con TypeScript y Tailwind CSS.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <FormularioProveedor 
            formData={formData} 
            isEditing={isEditing} 
            handleChange={handleChange} 
            handleSubmit={handleSubmit} 
            resetForm={resetForm} 
          />
          <div className="lg:col-span-2">
            <ListaProveedores 
              proveedores={proveedores} 
              handleEdit={handleEdit} 
              handleDelete={handleDelete} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}