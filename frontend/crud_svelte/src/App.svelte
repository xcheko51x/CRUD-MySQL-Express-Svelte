<script>
  import { onMount } from 'svelte';

  import UserTable from './components/UserTable.svelte';
  import UserModal from './components/UserModal.svelte';

  import { usuarios, form } from './stores/userStore';
  import {
    getUsuarios,
    createUsuario,
    updateUsuario,
    deleteUsuario
  } from './services/api';

  async function cargar() {
    usuarios.set(await getUsuarios());
  }

  function abrirModalCrear() {
    form.set({
      id: null,
      nombre: '',
      email: '',
      editando: false
    });

    const modal = new bootstrap.Modal(
      document.getElementById('userModal')
    );
    modal.show();
  }

  function editar(user) {
    form.set({
      id: user.id,
      nombre: user.nombre,
      email: user.email,
      editando: true
    });

    const modal = new bootstrap.Modal(
      document.getElementById('userModal')
    );
    modal.show();
  }

  async function guardar(e) {
    const data = e.detail;

    if (data.editando) {
      await updateUsuario(data.id, data);
    } else {
      await createUsuario(data);
    }

    reset();
    cargar();
  }

  async function eliminar(id) {
    await deleteUsuario(id);
    cargar();
  }

  function reset() {
    form.set({
      id: null,
      nombre: '',
      email: '',
      editando: false
    });
  }

  onMount(cargar);
</script>

<div class="container mt-5">
  <h1 class="text-center mb-4">CRUD Svelte</h1>

  <!-- 🔥 BOTÓN PRINCIPAL -->
  <div class="d-flex justify-content-end mb-3">
    <button class="btn btn-primary" on:click={abrirModalCrear}>
      + Crear Usuario
    </button>
  </div>

  <UserTable
    on:editar={(e) => editar(e.detail)}
    on:eliminar={(e) => eliminar(e.detail)}
  />

  <UserModal on:guardar={guardar}/>
</div>