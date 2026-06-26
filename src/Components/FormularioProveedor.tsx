import { type ChangeEvent, type FormEvent } from 'react';
import type { Proveedor } from '../Types/Proveedor';

interface FormularioProveedorProps {
  formData: Proveedor;
  isEditing: boolean;
  handleChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
  resetForm: () => void;
}

export default function FormularioProveedor({ formData, isEditing, handleChange, handleSubmit, resetForm }: FormularioProveedorProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold text-slate-800 mb-5">
        {isEditing ? '📝 Editar Proveedor' : '➕ Registrar Proveedor'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Nombre Comercial</label>
          <input type="text" name="nombre" value={formData.nombre} onChange={handleChange}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white" placeholder="Ej. Suministros Industriales" />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Contacto / Representante</label>
          <input type="text" name="contacto" value={formData.contacto} onChange={handleChange}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white" placeholder="Ej. Carlos Mendoza" />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Teléfono</label>
          <input type="text" name="telefono" value={formData.telefono} onChange={handleChange}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white" placeholder="Ej. 22446688" />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Correo Electrónico</label>
          <input type="email" name="correo" value={formData.correo} onChange={handleChange}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white" placeholder="proveedor@correo.com" />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Dirección Física</label>
          <textarea name="direccion" value={formData.direccion} onChange={handleChange} rows={2}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white resize-none" placeholder="Ubicación de la distribuidora..." />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" className={`flex-1 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors ${isEditing ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
            {isEditing ? 'Guardar Cambios' : 'Registrar'}
          </button>
          {isEditing && (
            <button type="button" onClick={resetForm} className="px-4 py-2.5 bg-slate-200 text-slate-700 text-sm font-medium rounded-xl hover:bg-slate-300">
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}