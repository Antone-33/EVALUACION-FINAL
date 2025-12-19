import { useEffect, useState } from 'react'
import { Button, Form, Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export function Categories() {
  const [categorias, setCategorias] = useState([])
  const [nombre, setNombre] = useState('')
  const [editId, setEditId] = useState(null)

  // GET
  const fetchCategorias = async () => {
    const res = await fetch('http://localhost:3001/categorias')
    const data = await res.json()
    setCategorias(data)
  }

  useEffect(() => {
    fetchCategorias()
  }, [])

  // CREATE + UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!nombre) {
      alert('Ingrese nombre de categoría')
      return
    }

    if (editId) {
      // UPDATE
      await fetch(`http://localhost:3001/categorias/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre })
      })
    } else {
      // CREATE
      await fetch('http://localhost:3001/categorias', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre })
      })
    }

    setNombre('')
    setEditId(null)
    fetchCategorias()
  }

  // DELETE
  const eliminarCategoria = async (id) => {
    const confirmacion = confirm('¿Eliminar categoría?')
    if (!confirmacion) return

    await fetch(`http://localhost:3001/categorias/${id}`, {
      method: 'DELETE'
    })

    fetchCategorias()
  }

  // EDIT
  const editarCategoria = (categoria) => {
    setEditId(categoria.id)
    setNombre(categoria.nombre)
  }

  return (
    <>
      <Link to="/">
        <Button variant="secondary" className="mb-3">
          Volver a Productos
        </Button>
      </Link>

      <h1>Categorías</h1>

      <Form onSubmit={handleSubmit} className="mb-4">
        <Form.Group>
          <Form.Label>Nombre de categoría</Form.Label>
          <Form.Control
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej: Bebidas"
          />
        </Form.Group>

        <Button type="submit" className="mt-2">
          {editId ? 'Actualizar' : 'Registrar'}
        </Button>
      </Form>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {categorias.map((c, index) => (
            <tr key={c.id}>
              <td>{index + 1}</td>
              <td>{c.nombre}</td>
              <td>
                <Button
                  size="sm"
                  className="me-2"
                  onClick={() => editarCategoria(c)}
                >
                  Editar
                </Button>

                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => eliminarCategoria(c.id)}
                >
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  )
}
