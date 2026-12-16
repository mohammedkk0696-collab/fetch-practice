async function getProduct(){
    try {
        let response=await fetch(
            "https://dummyjson.com/products"
        );

        if (!response.ok){
            throw new Error("fail to fetch data")
        }

        let data=await response.json()

        let product=data.products;

        const filteredProducts = product.filter(
            product => product.rating < 3
        );

        console.log(filteredProducts);

        }catch (error) {
            console.log(error.message)
    }
} 

getProduct()