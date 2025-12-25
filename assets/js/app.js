let cl = console.log;

let resulthtml = '';
arr.forEach((product)=>{
    resulthtml += `
    <div class=" col-3 mt-4">
    <div class= card h-100> 
                <img src="${product.image}" class= card-img-top p-2>
                <div class="card-body text-center h-100">
                    <h5>${product.title}</h5>
                    <h6 class="text-primary"> $${product.price}</h6>
                    <h7 class="text-muted">${product.category}</h7>
                    <div class="rating mt-2">
                    <i class="fa-regular fa-star"></i>
                    <span>${product.rating.rate} | ${product.rating.count} Reviews</span>
                    </div>
                    <div class="card-footer text- center mt-5">
                    <button type="button" class="btn btn-primary">Add To Cart</button>
                </div>
                </div>
                </div>
                
            </div>`

})

const productcard = document.getElementById('productcard')
productcard.innerHTML= resulthtml;


