export default function ProductCard ({product, onToggleFavorite}){
  const {id, name, price, category, image, isFavorite} = product

  return (
    <div>
      <img src={image} alt={name} />
      <h3>Name: {name}</h3>
      <p>Price: ${price}</p>
      <p className="category">Category: {category}</p>
      <button onClick={() => onToggleFavorite(id)}>
        {isFavorite ? '❤️' : '💙'}
      </button>
    </div>
  )
}
