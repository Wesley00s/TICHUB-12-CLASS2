import { CategoryModel } from "./model/category.model";
import { ProductModel } from "./model/product.model";
import { CartModel } from "./model/cart.model";
import { UserModel } from "./model/user.model";
import { UserRole } from "./model/user-role.enum";

const techCategory = new CategoryModel(1, "Electronics");
const laptop = new ProductModel(101, "MacBook Air", 1000, techCategory, 0.1);

const user = new UserModel(1, "wesley_dev", "wesley@example.com", UserRole.ADMIN);
const myCart = new CartModel();

myCart.addItem(laptop, 2);
myCart.addItem(laptop, 1);

console.log(`User: ${user.username} | Role: ${user.role}`);
console.log(`Total items in cart: ${myCart.getTotalItems()}`);
console.log(`Total price: $${myCart.getFinalPrice()}`);