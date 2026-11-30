import { Routes,Route } from 'react-router'
import Header from './components/Header'
import MenuPage from './pages/MenuPage'
import DonePage from './pages/DonePage'
import CartPage from './pages/CartPage'
import DetailPage from './pages/DetailPage'
import NotFound from './pages/NotFound'

import './App.scss'

function App() {

    return (
        <>
            <Header/>

            <main className='content'>
                <Routes>
                    <Route path='/' element={<MenuPage/>}/>
                    <Route path='/menu/:id' element={<DetailPage/>}/>
                    <Route path='/cart' element={<CartPage/>}/>
                    <Route path='/done' element={<DonePage/>}/>
                    <Route path='*' element={<NotFound/>}/>
                </Routes>
            </main>
        </>
)
}

export default App
