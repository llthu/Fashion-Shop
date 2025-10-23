import cloth1 from '../assets/cloth1.png';
import cloth2 from '../assets/cloth2.png';
import cloth3 from '../assets/cloth3.png';
import ProductCard from '../components/ProductCard';
const products=[
  {id: 1,name: "T-shirt",price: 20,image: cloth1 },
  {id: 2, name: "Jean",price: 40, image: cloth2},
  {id: 3, name: "Skirt",price: 60, image: cloth3}
];

function Shop() {
  return (
    <>
    <section className='grow bg-gray-100'>
      <div className='grid grid-cols-1  lg:grid-cols-3 gap-4 p-4'>
        {products.map((product)=> <ProductCard {...product}/>)}
      </div>
    </section>
    </>
  )
}

export default Shop
