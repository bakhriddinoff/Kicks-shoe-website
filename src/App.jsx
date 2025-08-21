import './App.css'
import Header from './components/Header'
import NewDrops from './components/NewDrops'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Reviews from './components/Reviews'

export default function App() {
    return(
        <>
        <Header/>
        <Hero/>
        <NewDrops/>
        <Categories/>
        <Reviews/>
        </>
    )
}