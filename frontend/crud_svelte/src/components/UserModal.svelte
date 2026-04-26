<script>
  import { form } from '../stores/userStore';
  import { createEventDispatcher } from 'svelte';

  const dispatch = createEventDispatcher();
</script>

<div class="modal fade" id="userModal">
  <div class="modal-dialog">
    <div class="modal-content">

      <div class="modal-header">
        <h5 class="modal-title">
          {$form.editando ? 'Editar Usuario' : 'Crear Usuario'}
        </h5>

        <button
          class="btn-close"
          data-bs-dismiss="modal"
          aria-label="Cerrar"
        ></button>
      </div>

      <div class="modal-body">
        <input
          class="form-control mb-2"
          bind:value={$form.nombre}
          placeholder="Nombre"
        />

        <input
          class="form-control"
          bind:value={$form.email}
          placeholder="Email"
        />
      </div>

      <div class="modal-footer">
        <button
          class="btn btn-secondary"
          data-bs-dismiss="modal"
        >
          Cancelar
        </button>

        <button
          class="btn {$form.editando ? 'btn-warning' : 'btn-success'}"
          on:click={() => dispatch('guardar', $form)}
          data-bs-dismiss="modal"
        >
          {$form.editando ? 'Actualizar' : 'Crear'}
        </button>
      </div>

    </div>
  </div>
</div>