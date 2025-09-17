var Name=document.getElementById("ProductName");
var Price=document.getElementById("ProductPrice");
var Category=document.getElementById("ProductCate");
var Describtion=document.getElementById("ProductDesc");
var mainBtn=document.getElementById("mainBtn");
var Update
var inCase = 'create';
var ProductList=[]
if (localStorage.getItem("List")!=null) {
    ProductList=JSON.parse(localStorage.getItem("List"));
    displayProduct();
}else{
    ProductList=[]
}
// Function addProduct
function addProduct(){
        var Product={
            name:Name.value,
            price:Price.value,
            cate:Category.value,
            desc:Describtion.value,
        };
        clearProduct();
    
    if (inCase === 'create'){
    ProductList.push(Product);
    displayProduct();
    localStorage.setItem("List",JSON.stringify(ProductList))
    
    }
    else{
    ProductList[Update]=Product
    displayProduct();
    mainBtn.innerText='Add Product'
    inCase = 'create'
    displayProduct();
    localStorage.setItem("List",JSON.stringify(ProductList))
    
    }            
}
// Function displayProduct
function displayProduct() {
    cartoona=``;
    for (var i = 0; i < ProductList.length; i++) {
        cartoona+=` <tr>
                <td>${i+1}</td>
                <td>${ProductList[i].name}</td>
                <td>${ProductList[i].price}</td>
                <td>${ProductList[i].cate}</td>
                <td>${ProductList[i].desc}</td>
                <td><button onclick="UpdateProduct(${i})" class=" btn btn-outline-warning">Update</button></td>
                <td><button onclick="deleteProduct(${i})" class=" btn btn-outline-danger">Delete</button></td>

            </tr>`
    }
    document.getElementById("Tbody").innerHTML=cartoona;
}
// Function clearProduct
function clearProduct() {
    Name.value="";
    Price.value="";
    Category.value="";
    Describtion.value="";
}
// Function deleteProduct
function deleteProduct(index) {
    ProductList.splice(index,1);
    displayProduct();
    localStorage.setItem("List",JSON.stringify(ProductList))

}
// Function UpdateProduct
function UpdateProduct(index) {
    Name.value=ProductList[index].name;
    Price.value= ProductList[index].price;
    Category.value=ProductList[index].cate;
    Describtion.value=ProductList[index].desc ;
    mainBtn.innerText="UpdateProduct";
    Update=index;
    inCase = 'update'
}

// Function Search
function searchProduct(item) {
    cartoona=``;
    for (var i = 0; i < ProductList.length; i++) {
        if (ProductList[i].name.toLowerCase().includes(item.toLowerCase())==true) {
            ProductList[i].newName=ProductList[i].name.replace(item,`<span class=" text-danger fw-bolder">${item}</span>`)
        cartoona+=` <tr>
                <td>${i+1}</td>
                <td>${ProductList[i].newName?ProductList[i].newName:ProductList[i].name}</td>
                <td>${ProductList[i].price}</td>
                <td>${ProductList[i].cate}</td>
                <td>${ProductList[i].desc}</td>
                <td><button onclick="UpdateProduct(${i})" class=" btn btn-outline-warning">Update</button></td>
                <td><button onclick="deleteProduct(${i})" class=" btn btn-outline-danger">Delete</button></td>

            </tr>`
        }
    }
    document.getElementById("Tbody").innerHTML=cartoona;
}
// Function validate Name
function validationName() {
    var regex=/^[A-Z][a-z]{3,8}$/
    if (regex.test(Name.value)) {
        document.getElementById('nameError').classList.add('d-none');
    }else{
        document.getElementById('nameError').classList.remove('d-none');

    }
}

// Function validate Price
function validationPrice() {
    var regex=/^[0-9]{2,6}$/
    if (regex.test(Price.value)) {
        document.getElementById('priceError').classList.add('d-none');
    }else{
        document.getElementById('priceError').classList.remove('d-none');

    }
}

// Function validate category
function validationCategory() {
    var regex=/^[A-Z][a-z]{1,8}$/
    if (regex.test(Category.value)) {
        document.getElementById('categoryError').classList.add('d-none');
    }else{
        document.getElementById('categoryError').classList.remove('d-none');
    }
}

// Function validate Describtion
function validationDescribtion() {
    var regex=/^[A-Z][a-z]{3,8}$/
    if (regex.test(Describtion.value)) {
        document.getElementById('describtionError').classList.add('d-none');
    }else{
        document.getElementById('describtionError').classList.remove('d-none');
    }
}