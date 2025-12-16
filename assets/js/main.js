let products = JSON.parse(localStorage.getItem("products")) || [];

const productForm = document.getElementById('productForm');

if (productForm) {
    let nameInput = document.getElementById('name'); 
    let priceInput = document.getElementById('price');
    let categoryInput = document.getElementById('category');
    let imgInput = document.getElementById('img');
    let submitBtn = document.getElementById('submitBtn');
    let tableBody = document.getElementById('tableBody');

    let mood = 'create';
    let tmpIndex;

    submitBtn.onclick = function(e) {
        e.preventDefault(); 
        
        let newPro = {
            name: nameInput.value.toLowerCase(), 
            price: Number(priceInput.value), 
            category: categoryInput.value,
            img: imgInput.value, 
        }

        if(nameInput.value != '' && priceInput.value != '' && categoryInput.value != '' && imgInput.value != ''){
            
            if(mood == 'create') {
                products.push(newPro); 
            } else {
                products[tmpIndex] = newPro;
                mood = 'create';
                submitBtn.innerHTML = 'Add Product';
            }
            
            localStorage.setItem('products', JSON.stringify(products));
            clearData(); 
        } else {
            alert("Please fill all fields!");
        }
        showAdminData(); 
    }
    function clearData() {
        nameInput.value = '';
        priceInput.value = '';
        imgInput.value = '';
        categoryInput.value = 'electronics'; 
    }
    function showAdminData() {
        let table = '';
        
        for(let i = 0; i < products.length; i++) {
            table += `
            <tr>
                
                <td><img src="${products[i].img}" class="product-img-small" style="width: 50px; height: 50px; object-fit: cover;"></td>
                <td>${products[i].name}</td>
                <td>$${products[i].price}</td>
                <td>${products[i].category}</td>
                <td>
                    <button onclick="updateData(${i})" id="update-btn">Update</button>
                    <button onclick="deleteData(${i})" id="delete-btn">Delete</button>
                </td>
            </tr>
            `;
        }
        tableBody.innerHTML = table;
    }
    function deleteData(i) {
        products.splice(i, 1); 
        localStorage.setItem('products', JSON.stringify(products)); 
        showAdminData(); 
    }

    function updateData(i) {
        nameInput.value = products[i].name;
        priceInput.value = products[i].price;
        categoryInput.value = products[i].category;
        imgInput.value = products[i].img;
        
        submitBtn.innerHTML = 'Update';
        mood = 'update';
        tmpIndex = i; 

        window.scrollTo({ top: 0, behavior: 'smooth' }); 
    }
    showAdminData();
}

const productList = document.getElementById("productList");

if (productList) {
    const search = document.getElementById("search");
    const categoryFilter = document.getElementById("categoryFilter");
    const priceSort = document.getElementById("priceSort");

    function displayProducts(data){
        productList.innerHTML= "";
        data.forEach(p=>{
            productList.innerHTML += `
                <div class="card">
                    <img src="${p.img}">
                    <h3>${p.name}</h3>
                    <p>${p.price} $</p>
                    <small>${p.category}</small>
                </div>
            `;
        });

    }
    function filterProducts(){
        let filtered =[...products];
        if(search.value.trim()!==""){
            filtered=filtered.filter(p =>
                p.name.toLowerCase().includes(search.value.toLowerCase())) 
        }
        if(categoryFilter.value !== "all"){
            filtered = filtered.filter(p=>
                p.category== categoryFilter.value)
        } 
        if(priceSort.value == "asc"){
            filtered.sort((a, b) => a.price - b.price);
        } else if(priceSort.value == "desc"){
            filtered.sort((a, b) => b.price - a.price);
        }
        displayProducts(filtered);
    }

   
    search.addEventListener("input", filterProducts);
    categoryFilter.addEventListener("change", filterProducts);
    priceSort.addEventListener("change", filterProducts);

   
    displayProducts(products); 
}

