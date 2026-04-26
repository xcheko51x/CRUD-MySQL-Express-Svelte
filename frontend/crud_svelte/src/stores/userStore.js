import { writable } from 'svelte/store';

export const usuarios = writable([]);
export const loading = writable(false);

export const form = writable({
  id: null,
  nombre: '',
  email: '',
  editando: false
});