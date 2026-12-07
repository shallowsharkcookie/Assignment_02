const products = {
    item1: { name: "古斯塔夫列車炮", price: 677777777, stock: 1, img: "gustav.jpg" },
    item2: { name: "純氧魚雷三聯裝", price: 3255555, stock: 3, img: "Equip_L_149.webp" },
    item3: { name: "射水魚號潛艇", price: 877777777, stock: 2, img: "USS_Archerfish;0831110.jpg" },
    item4: { name: "試作型雙聯裝406mmMK4", price: 10000000, stock: 15, img: "mk4.jpg" },
    item5: { name: "紫電改型戰鬥機", price: 499999999, stock: 8, img: "purpleflash.jpg" }
};

function getStockData() {
    const saved = localStorage.getItem("shopnow_stock");
    if (!saved){
        const defaultstock = {};
        for (const id in products) {
            defaultstock[id] = products[id].stock;
        }
        localStorage.setItem("shopnow_stock", JSON.stringify(defaultstock));
        return defaultstock;
    }
    return JSON.parse(saved);
}

function getCartData(){
    const cart = localStorage.getItem("shopnow_cart");
    if(cart){
        return JSON.parse(cart);
    }
    else{
        return {};
    }
}

function addToCart(itemid, qty){
    const stockdata = getStockData();
    const cartdata = getCartData();
    if(stockdata[itemid] < qty){
        alert("庫存不足!");
        return false;
    }
    stockdata[itemid] -= qty;
    if(cartdata[itemid] == undefined){
        cartdata[itemid] = qty;
    }
    else{
        cartdata[itemid]+=qty;
    }
    localStorage.setItem("shopnow_stock", JSON.stringify(stockdata));
    localStorage.setItem("shopnow_cart", JSON.stringify(cartdata));
    return true;
}

const cartB = document.getElementById("topbutton1");
const buynowB = document.getElementById("topbutton2");
if(cartB){
    cartB.addEventListener("click",()=>{
        window.location.href = "01457148_cart.html";
    });
}

if (buynowB) {
    buynowB.addEventListener("click", () => {
        window.location.href = "01457148_cart.html"; 
    });
}

const goodcard = document.querySelectorAll(".goods");
goodcard.forEach((card, index)=>{
    const itemid = `item${index + 1}`;
    const stockText = card.querySelector("h6:nth-of-type(2)"); 
    const incartB = card.querySelector(".incart");
    const targetpage = `01457148_item${index + 1}.html`;
    function checkcardbound(){
        const lateststock = getStockData()[itemid];
        if(stockText){
            stockText.textContent = lateststock;
        }
        if(incartB && lateststock === 0){
            incartB.disabled = true;
            incartB.style.cursor = "not-allowed";
            incartB.textContent = "賣完了";
            incartB.style.opacity = "0.45";
        }

    }
    checkcardbound();
    card.style.cursor = "pointer";
    card.addEventListener("click", () => {
            window.location.href = targetpage;
        });
        if (incartB) {
            incartB.addEventListener("click", (e) => {
                e.stopPropagation(); 
                if (confirm("確定加入購物車?")) {
                    if (addToCart(itemid, 1)) {
                        checkcardbound();
                    }
                }
            });
        }
});

const logo = document.querySelector(".topbar h1");
if (logo) {
    logo.style.cursor = "pointer"; 
    logo.addEventListener("click", () => {
        window.location.href = "01457148_index.html";
    });
}

const backBtn = document.querySelector(".back");
if (backBtn) {
    backBtn.addEventListener("click", () => {
        window.location.href = "01457148_index.html";
    });
}

const counterEL = document.getElementById("counter");
const stockEL = document.getElementById("stock");
const plusB = document.querySelector(".plus");
const minusB = document.querySelector(".minus");
const inpageCartB = document.querySelector(".inpageincart");
const gopayB = document.querySelector(".gopay");
const pagematch = window.location.pathname.match(/item([1-5])\.html/);
if(counterEL && stockEL && plusB && minusB && pagematch){
    let count = 1;
    const currentItemId = `item${pagematch[1]}`;
    const maxstock = parseInt(stockEL.textContent, 10);
    function checkbound(){
        const latestStock = getStockData()[currentItemId];
        if(latestStock === 0){
            count = 1;
            counterEL.textContent = 0;
            minusB.disabled = true;
            plusB.disabled = true;
            if (inpageCartB){
            inpageCartB.disabled = true;
            inpageCartB.textContent = "已售完";
            inpageCartB.style.opacity = "0.45";
            inpageCartB.style.cursor = "not-allowed";
            }
            return;
        }
        if (count > latestStock){
            count = latestStock;
        }
        if (count < 1){
            count = 1;
        }
        counterEL.textContent = count;
        minusB.disabled = (count <= 1);
        plusB.disabled = (count >= latestStock);
    }
    checkbound();
    minusB.addEventListener("click", () => {
        if (count > 1) {
            count--;
            checkbound();
        }
    });
    plusB.addEventListener("click", () => {
        if (count < maxstock) {
            count++;
            checkbound();
        }
    });
    if(inpageCartB){
        inpageCartB.addEventListener("click", () => {
        if (count > 0 && addToCart(currentItemId, count)) {
            count = 1;      
            checkbound();   
        }
    });
    }
    if(gopayB){
        gopayB.addEventListener("click", () => {
            const cart = getCartData();
            if (Object.keys(cart).length === 0){
                alert("尚未選購商品!");
            } 
            else{
                if(confirm("確定要結帳嗎?")){
                    window.location.href = "01457148_cart.html"; 
                }
            }
        });
    }
}

const cartlistEL = document.getElementById("cart-list");
const totalpriceEL = document.getElementById("total-price");
const cartbackB = document.getElementById("cart-back-btn");
const checkoutB = document.getElementById("checkout-btn");
if(cartlistEL && totalpriceEL){
    function makeCart(){
        const curcartdata = getCartData();
        cartlistEL.innerHTML = "";
        let total = 0;
        for(const itemid in curcartdata){
            const qty = curcartdata[itemid];
            const productname = products[itemid];
            if(!productname || qty <= 0){
                continue;
            }
            const subtotal = productname.price * qty;
            total += subtotal;
            const itemrow = document.createElement("div");
            itemrow.className = "cart-item";
            itemrow.innerHTML = `
                <img src="${productname.img}" class="cart-item-img">
                <div>
                    <div class="cart-item-name">${productname.name}</div>
                    <div class="cart-item-price">單價：$${productname.price.toLocaleString()}</div>
                </div>
                <div class="cart-item-qty">數量：${qty}</div>
                <div class="cart-item-subtotal">$${subtotal.toLocaleString()}</div>
                <button type="button" class="cart-item-remove" data-id="${itemid}">移除</button>`;
            cartlistEL.appendChild(itemrow);
        }
        totalpriceEL.textContent = `$${total.toLocaleString()}`;
        if(checkoutB){
            checkoutB.disabled = (total === 0);
        }
        const removeB = cartlistEL.querySelectorAll(".cart-item-remove");
        removeB.forEach((btn) => {
            btn.addEventListener("click", () => {
                const targetid = btn.dataset.id; 
                removeitem(targetid);
            });
        });
    }
    function removeitem(itemid){
        const cartdata = getCartData();
        const stockdata = getStockData();
        const returnqty = (cartdata[itemid] || 0); 
        stockdata[itemid] = (stockdata[itemid] || 0) + returnqty;
        localStorage.setItem("shopnow_stock", JSON.stringify(stockdata));
        delete cartdata[itemid];
        localStorage.setItem("shopnow_cart", JSON.stringify(cartdata));
        makeCart(); 
    }
    makeCart();
    if(cartbackB){
        cartbackB.addEventListener("click", () => {
            window.location.href = "01457148_index.html";
        });
    }
    if(checkoutB){
        checkoutB.addEventListener("click", () => {
            if (confirm(`總金額為 ${totalpriceEL.textContent}，確定要結帳嗎？`)) {
                localStorage.removeItem("shopnow_cart");
                alert("感謝您的購買！訂單已完成。");
                makeCart();
            }
        });
    }
}

const restockB = document.querySelector(".restock");
if (restockB) {
    restockB.addEventListener("click", () => {
        if (confirm("確定要發動超級重新上架術嗎？")) {
            localStorage.removeItem("shopnow_stock");
            alert("補貨完成！");
            location.reload();
        }
    });
}

