interface Standard {
    id: number,
    name: string,
    price: number,
}

export type { Standard };

export default class Cart {
    products: Standard[] = [];

    add(product: Standard): void {
        this.products.push(product);
    }

    amount(products: Standard[]): number {
        return products.reduce((accumulator, currentItem) => {
            return accumulator + currentItem.price;
        }, 0);
    }

    discount(products: Standard[], allowance: number): number {
        const totalPrice = products.reduce((sum, product) => sum + product.price, 0);

         if (allowance < 0 || allowance > 100) {
            return totalPrice;
        }

        const totalAllowance = totalPrice - (totalPrice * (allowance / 100));
        return Number(totalAllowance.toFixed(2));
    }

    remove(productRemove: Standard): void {
        const product = this.products.some(
            (product) => product.id === productRemove.id
        );

        if (product) {
            this.products = this.products.filter(
                (product) => product.id !== productRemove.id
            );
        }
    }
}