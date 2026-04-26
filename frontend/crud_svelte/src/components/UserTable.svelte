<script>
  import { usuarios } from '../stores/userStore';
  import { createEventDispatcher } from 'svelte';

  const dispatch = createEventDispatcher();
</script>

<table class="table table-striped">
  <thead class="table-dark">
    <tr>
      <th>ID</th>
      <th>Nombre</th>
      <th>Email</th>
      <th>Acciones</th>
    </tr>
  </thead>

  <tbody>
    {#each $usuarios as user}
      <tr>
        <td>{user.id}</td>
        <td>{user.nombre}</td>
        <td>{user.email}</td>
        <td>
          <button class="btn btn-warning btn-sm"
            on:click={() => dispatch('editar', user)}>
            Editar
          </button>

          <button class="btn btn-danger btn-sm"
            on:click={() => dispatch('eliminar', user.id)}>
            Eliminar
          </button>
        </td>
      </tr>
    {/each}
  </tbody>
</table>