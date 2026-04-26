<script>
  import { form } from '../stores/userStore';
  import { createEventDispatcher } from 'svelte';

  const dispatch = createEventDispatcher();
</script>

<div class="card mb-4">
  <div class="card-body">
    <h5>Nuevo Usuario</h5>

    <input class="form-control mb-2" bind:value={$form.nombre} placeholder="Nombre"/>
    <input class="form-control mb-2" bind:value={$form.email} placeholder="Email"/>

    <button
      class="btn btn-success"
      on:click={() => dispatch('guardar', $form)}
    >
      Crear
    </button>
  </div>
</div>