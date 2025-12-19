import { Table, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export function TableProducts({ products, categorias, onDelete }) {

  const getCategoriaNombre = (categoriaId) => {
    if (!categoriaId) return 'Sin categoría'

    const categoria = categorias.find(
      c => String(c.id) === String(categoriaId)
    )

    return categoria ? categoria.nombre : 'Sin categoría'
  }

  return (
    <Table bordered>
      <thead>
        <tr>
          <th>#</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Categoría</th>
          <th>Imagen</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {products.map((p, index) => (
          <tr key={p.id}>
            <td>{index + 1}</td>
            <td>{p.nombre}</td>
            <td>S/ {p.precio}</td>

            {/* AQUÍ YA FUNCIONA */}
            <td>{getCategoriaNombre(p.categoriaId)}</td>

            <td>
              {p.imagen
                ? <img src={p.imagen} alt="" width={50} />
                : 'Sin imagen'}
            </td>

            <td>
              <Link to={`/edit/${p.id}`}>
                <Button size="sm" className="me-2">
                  Editar
                </Button>
              </Link>

              <Button
                size="sm"
                variant="danger"
                onClick={() => onDelete(p.id)}
              >
                Eliminar
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}
