import { useEffect, useState } from 'react'
import { Form, Button } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'

export function FormCreateProduct() {
  const [nombre, setNombre] = useState('')
  const [precio, setPrecio] = useState('')
  const [imagen, setImagen] = useState('')
  const [categoriaId, setCategoriaId] = useState('')
  const [categorias, setCategorias] = useState([])

  const navigate = useNavigate()
  const { id } = useParams() // para editar

  // cargar categorías
  useEffect(() => {
    fetch('http://localhost:3001/categorias')
      .then(res => res.json())
      .then(data => setCategorias(data))
  }, [])

  // si es editar, cargar producto
  useEffect(() => {
    if (id) {
      fetch(`http://localhost:3001/productos/${id}`)
        .then(res => res.json())
        .then(p => {
          setNombre(p.nombre)
          setPrecio(p.precio)
          setImagen(p.imagen)
          setCategoriaId(p.categoriaId)
        })
    }
  }, [id])

  const handlerSubmit = async (e) => {
    e.preventDefault()

    if (!nombre || !precio || !categoriaId) {
      alert('Complete los campos obligatorios')
      return
    }

    const product = {
      nombre,
      precio: Number(precio),
      imagen,
      categoriaId
    }

    if (id) {
      // UPDATE
      await fetch(`http://localhost:3001/productos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      })
    } else {
      // CREATE
      await fetch('http://localhost:3001/productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      })
    }

    navigate('/')
  }

  return (
    <Form onSubmit={handlerSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Nombre</Form.Label>
        <Form.Control
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Precio</Form.Label>
        <Form.Control
          type="number"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Categoría</Form.Label>
        <Form.Select
          value={categoriaId}
          onChange={(e) => setCategoriaId(e.target.value)}
        >
          <option value="">Seleccione</option>
          {categorias.map(c => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Imagen (URL)</Form.Label>
        <Form.Control
          value={imagen}
          onChange={(e) => setImagen(e.target.value)}
        />
      </Form.Group>

      <Button type="submit">
        {id ? 'Actualizar' : 'Registrar'}
      </Button>
    </Form>
  )
}
