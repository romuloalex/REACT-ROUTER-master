import { Routes, Route } from 'react-router'

import { Layout } from '../components/Layout'

import { Home } from "../pages/Home"
import { Product } from '../pages/Product'
import { NotFound } from '../pages/NotFound'
import { Details } from '../pages/Details'

export function AppRoutes(){
  return (
    <Routes>
      <Route path='/' element={<Layout />} >
        <Route path='/' index element={<Home />} />
        <Route path="/Product" element={<Product />} />
        <Route path="/details/:id" element={<Details />} />
      </Route>

      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}