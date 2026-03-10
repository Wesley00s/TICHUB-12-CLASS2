import type { ProductModel } from "./product.model";

interface CartItem {
    product: ProductModel;
    quantity: number;
}

export class CartModel {
    constructor(public items: CartItem[] = []) {}

    public addItem(product: ProductModel, quantity: number): void {
        const alreadyExists = this.items.some(item => item.product.id === product.id);

        if (alreadyExists) {
            const existingItem = this.items.find(item => item.product.id === product.id);
            if (existingItem) {
                existingItem.quantity += quantity;
            }
        } else {
            this.items.push({ product, quantity });
        }
    }

    public getTotalItems(): number {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    public getFinalPrice(): number {
        return this.items.reduce((total, item) => {
            const price = item.product.getPriceWithDiscount();
            return total + (price * item.quantity);
        }, 0);
    }
}