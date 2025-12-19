import { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { TableProducts } from '../components/TableProducts'

export function List() {
  const [products, setProducts] = useState([])
  const [categorias, setCategorias] = useState([])

  const fetchProducts = async () => {
    const res = await fetch('http://localhost:3001/productos')
    const data = await res.json()
    setProducts(data)
  }

  const fetchCategorias = async () => {
    const res = await fetch('http://localhost:3001/categorias')
    const data = await res.json()
    setCategorias(data)
  }

  useEffect(() => {
    fetchProducts()
    fetchCategorias()
  }, [])

  const eliminarProducto = async (id) => {
    const confirmacion = confirm('¿Eliminar producto?')
    if (!confirmacion) return

    await fetch(`http://localhost:3001/productos/${id}`, {
      method: 'DELETE'
    })
    fetchProducts()
  }

return (
    <>
        <h1>Listado de Productos</h1>

        <div className="mb-3 d-flex gap-2">
        <Link to="/create">
            <Button>Registrar Producto</Button>
        </Link>

        <Link to="/categorias">
            <Button variant="secondary">
            Registrar Categoría
            </Button>
        </Link>
        </div>

        {products.length > 0 ? (
        <TableProducts
            products={products}
            categorias={categorias}
            onDelete={eliminarProducto}
        />
        ) : (
        <h2>No hay productos</h2>
        )}
    </>
    )
}
