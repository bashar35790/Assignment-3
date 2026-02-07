function newPrice(currentPrice, discount) {
    if(discount < 0 || discount > 100 || currentPrice < 0 || typeof currentPrice !== 'number' || typeof discount !== 'number') {
        return "Invalid";
    }else {
        const discountPrice = (currentPrice * discount)/100;
        const finalPrice = currentPrice - discountPrice;
        return finalPrice.toFixed(3);
    }
}

const price = newPrice("100" , 10);
console.log(`The new price after discount is: $${price}`);