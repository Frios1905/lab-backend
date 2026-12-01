const { crearTabla, crearUsuario, listarUsuarios, actualizarUsuario, eliminarUsuario } = require('./usuarios');

async function main() {
  try {
    await crearTabla();
    const nuevoId = await crearUsuario('Facu', 'facu@lab.local');
    console.log('Usuarios en DB:', await listarUsuarios());

    await actualizarUsuario(nuevoId, 'Facu Actualizado', 'facu.nuevo@lab.local');
    console.log('Usuarios actualizados:', await listarUsuarios());

    await eliminarUsuario(nuevoId);
    console.log('Usuarios tras eliminar:', await listarUsuarios());
  } catch (err) {
    console.error('Error:', err);
  }
}

main();
