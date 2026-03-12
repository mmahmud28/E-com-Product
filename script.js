const loadData = async ()=>{
    const res = await(fetch("https://dummyjson.com/products"));
    const data = await (res.json());
    disPlayData(data.products)
    
}

const dataContainer = document.getElementById("dataContainer");

const disPlayData = (array) =>{

    dataContainer.innerHTML="";

   for (myData of array){
    const card = document.createElement("div");
    card.className="bg-white shadow-lg rounded-2xl p-6 space-y-4 mb-1";
    card.innerHTML=`
     <h1 id="title" class="text-2xl font-bold text-gray-800">
                ${myData.title}
            </h1>

            <p id="description" class="text-gray-600">
               ${myData.description}
            </p>

            <div class="flex items-center justify-between">
                <button id="category" class="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                    ${myData.category}
                </button>

                <p id="price" class="text-xl font-semibold text-green-600">
                    ${myData.price}
                </p>
            </div>

            <p class="text-sm text-red-500 font-medium">
                Discount: <span id="discountPercentage">${myData.discountPercentage}</span>
            </p>

            <div class="flex justify-between text-sm text-gray-600">
                <p>⭐ Rating: <span id="rating">${myData.rating}</span></p>
                <p>Stock: <span id="stock">${myData.stock}</span></p>
            </div>

            <div class="text-sm text-gray-600">
                <p>Tags: <span id="tags"></span></p>
            </div>

            <div class="text-sm text-gray-700 space-y-1">
                <p>Brand: <span id="brand">${myData.brand}</span></p>
                <p>SKU: <span id="sku">${myData.sku}</span></p>
            </div>

            <div class="border-t pt-3 text-sm text-gray-600 space-y-1">
                <p>Weight: <span id="weight">${myData.weight}</span></p>
                <p>Dimensions: <span id="dimensions"></span></p>
            </div>

            <div class="border-t pt-3 text-sm text-gray-600 space-y-1">
                <p>Warranty: <span id="warrantyInformation">${myData.warrantyInformation}</span></p>
                <p>Shipping: <span id="shippingInformation">${myData.shippingInformation}</span></p>
                <p class="font-medium text-green-600">
                    Status: <span id="availabilityStatus">${myData.availabilityStatus}</span>
                </p>
            </div>
    `
    dataContainer.appendChild(card);
    
   }

}

loadData();