const loadData = async ()=>{
    const res = await(fetch("https://dummyjson.com/products"));
    const data = await (res.json());
    disPlayData(data.products)
    
}

const dataContainer = document.getElementById("dataContainer");

const disPlayData = (array) =>{

   for (myData of array){
    console.log(myData.title);
    
   }

}

loadData();