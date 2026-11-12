import { revalidatePath } from "next/cache";
import { connection } from "next/server";
import { crearCliente, listarClientes } from "@/lib/clientes";

/** Guarda el cliente del formulario. Corre en el servidor (Server Action). */
async function agregarCliente(formData: FormData) {
  "use server";
  const nombre = String(formData.get("nombre") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  if (!nombre) return;
  crearCliente({ nombre, email: email || null });
  revalidatePath("/");
}

export default async function ClientesPage() {
  // Lee la base en cada pedido, no al compilar.
  await connection();
  const clientes = listarClientes();

  return (
    <>
      <h1>Clientes</h1>

      <form action={agregarCliente} className="formulario">
        <label>
          Nombre
          <input name="nombre" required />
        </label>
        <label>
          Email
          <input name="email" type="email" />
        </label>
        <button type="submit">Agregar cliente</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Alta</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map((c) => (
            <tr key={c.id}>
              <td>{c.nombre}</td>
              <td>{c.email ?? "—"}</td>
              <td>{c.creado_en.slice(0, 10)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
