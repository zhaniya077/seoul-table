export const discountPrice=(price,discount)=>Math.round(price*(1-discount/100))
export const cartTotal=cart=>cart.reduce((sum,item)=>sum+item.price*item.quantity,0)
export const validDish=(name,price,description)=>Boolean(name.trim()&&Number(price)>0&&description.trim())
