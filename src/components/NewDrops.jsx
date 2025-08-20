import Card from './Card'
import data from '../data/data.json'
console.log(data)
const NewDrops = () => {
    return (
        <section className='newDrops'>
            <div className="drops-top">
                <h2 className='heading2'>
                    DON'T MISS OUT<br/> NEW DROPS
                </h2>
                {/* Component bo'lishi kerak */}
                <button className='shop shop2'>Shop new Drops</button>
            </div>

            <ul className="newArrivals">
                {
                    data.map((product) => (
                    <Card 
                    // title={data[0].name} bu bitta narsani o'zini chiqaradi
                    // price={data[0].price}
                    // image={data[0].image}
                    title={product.name}
                    price={product.price}
                    image={product.image}
                    />
                    ))
                }
            </ul>
        </section>
    )
}

export default NewDrops;