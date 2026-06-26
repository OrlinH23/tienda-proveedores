import { useState, useEffect, type ChangeEvent, type FormEvent } from 'react';
import Swal from 'sweetalert2';
import type { Proveedor } from '../Types/Proveedor';

export function useProveedor() {
  const [proveedores, setProveedores] = useState<Proveedor[]>(() => {
    const saved = localStorage.getItem('proveedores_tienda');
    return saved ? JSON.parse(saved) : [];
  });

  const [formData, setFormData] = useState<Proveedor>({
    id: '', nombre: '', contacto: '', telefono: '', correo: '', direccion: ''
  });

  const [isEditing, setIsEditing] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('proveedores_tienda', JSON.stringify(proveedores));
  }, [proveedores]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validarFormulario = (): boolean => {
    const { nombre, contacto, telefono, correo, direccion } = formData;
    
    if (!nombre.trim() || !contacto.trim() || !telefono.trim() || !correo.trim() || !direccion.trim()) {
      Swal.fire({ icon: 'error', title: 'Campos vacíos', text: 'Por favor, rellena todos los campos.', confirmButtonColor: '#3B82F6' });
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      Swal.fire({ icon: 'error', title: 'Correo inválido', text: 'El formato del correo electrónico es incorrecto.', confirmButtonColor: '#3B82F6' });
      return false;
    }
    if (telefono.replace(/\D/g, '').length < 8) {
      Swal.fire({ icon: 'error', title: 'Teléfono inválido', text: 'Debe contener al menos 8 números.', confirmButtonColor: '#3B82F6' });
      return false;
    }
    return true;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validarFormulario()) return;

    if (isEditing) {
      setProveedores(proveedores.map(p => p.id === formData.id ? formData : p));
      setIsEditing(false);
      Swal.fire({ icon: 'success', title: '¡Actualizado!', text: 'Proveedor modificado correctamente.', timer: 1500, showConfirmButton: false });
    } else {
      setProveedores([...proveedores, { ...formData, id: Date.now().toString() }]);
      Swal.fire({ icon: 'success', title: '¡Guardado!', text: 'Nuevo proveedor registrado con éxito.', timer: 1500, showConfirmButton: false });
    }
    resetForm();
  };

  const handleEdit = (proveedor: Proveedor) => {
    setFormData(proveedor);
    setIsEditing(true);
  };

  const handleDelete = (id: string) => {
    Swal.fire({
      title: '¿Eliminar proveedor?',
      text: "Esta acción removerá permanentemente al proveedor.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Sí, borrar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        setProveedores(proveedores.filter(p => p.id !== id));
        Swal.fire({ icon: 'success', title: 'Eliminado', text: 'El registro fue borrado.', timer: 1500, showConfirmButton: false });
        if (formData.id === id) resetForm();
      }
    });
  };

  const resetForm = () => {
    setFormData({ id: '', nombre: '', contacto: '', telefono: '', correo: '', direccion: '' });
    setIsEditing(false);
  };

  return { proveedores, formData, isEditing, handleChange, handleSubmit, handleEdit, handleDelete, resetForm };
}