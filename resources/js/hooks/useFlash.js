// resources/js/Hooks/useFlash.js
import { useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import toast from 'react-hot-toast';

export const useFlash = () => {
  const { props } = usePage(); // Inertia met les flash dans props
  
  useEffect(() => {
    // Vérifie si un flash message existe
    if (props.flash?.message) {
      const { type, message } = props.flash;
      
      // Affiche le toast selon le type
      switch (type) {
        case 'success':
          toast.success(message);
          break;
        case 'error':
          toast.error(message);
          break;
        case 'info':
          toast(message, { icon: 'ℹ️' });
          break;
        default:
          toast(message);
      }
    }
  }, [props.flash]); // Se re-déclenche quand props.flash change
};