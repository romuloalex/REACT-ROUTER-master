import { useNavigate } from "react-router"

export function Home() {
  const navigate = useNavigate()

  function productsOpen(){
    navigate('/product')
  }

  return (
    <div>
      <h1>Página Home</h1>

      <nav>
        <a href="/product">Produtos</a>
        <a href="/product?category=tvs&price=2000">Categoria</a>

        <button type="button" onClick={productsOpen}>Ver produtos</button>
      </nav>
    </div>
  )
}