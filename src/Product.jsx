function Product(props) {

    return(
        <div>
            <h1>Product Name: {props.prodName}</h1>
            <h2>Product Price: {props.price} </h2>
            <h3>Category: {props.category}</h3>
            <h4>Stock: {props.stock}</h4>
        </div>
    )
}

export default Product;