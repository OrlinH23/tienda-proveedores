import type { Proveedor } from '../Types/Proveedor';

interface ListaProveedoresProps {
  proveedores: Proveedor[];
  handleEdit: (proveedor: Proveedor) => void;
  handleDelete: (id: string) => void;
}

export default function ListaProveedores({ proveedores, handleEdit, handleDelete }: ListaProveedoresProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <h2 className="text-xl font-bold text-slate-800 mb-5">📋 Directorio de Proveedores</h2>

      {proveedores.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50">
          <p className="text-slate-500 font-medium">No hay proveedores registrados para Alejandro.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Empresa / Rep</th>
                <th className="py-3 px-4">Enlace Directo</th>
                <th className="py-3 px-4">Dirección</th>
                <th className="py-3 px-4 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {proveedores.map((prov) => (
                <tr key={prov.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-4">
                    <div className="font-bold text-slate-900">{prov.nombre}</div>
                    <div className="text-xs text-slate-500">Contacto: {prov.contacto}</div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-medium text-slate-800">{prov.telefono}</div>
                    <div className="text-xs text-slate-400">{prov.correo}</div>
                  </td>
                  <td className="py-4 px-4 max-w-[160px] truncate text-slate-500" title={prov.direccion}>
                    {prov.direccion}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex justify-center gap-3">
                      <button onClick={() => handleEdit(prov)} className="text-amber-600 hover:text-amber-700 text-xs font-bold uppercase tracking-wider">Editar</button>
                      <button onClick={() => handleDelete(prov.id)} className="text-red-600 hover:text-red-700 text-xs font-bold uppercase tracking-wider">Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}