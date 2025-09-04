import type { Standard } from "../purchase_amount"
import Cart from "../purchase_amount";

const form = new Cart();
const milkProduct: Standard = {
        id: 1007,
        name: 'Milk',
        price: 100,
    }
    
    const breadProduct: Standard = {
        id: 1000,
        name: 'Bread',
        price: 30,
    }

test('add', () => {
    const form = new Cart();

    form.add(milkProduct);
    form.add(breadProduct);

    expect(form.products.length).toBe(2);
})

test('amount', () => {
    const form = new Cart();

    const link: Standard[] = [milkProduct, breadProduct];

    expect(form.amount(link)).toBe(130);
});

test('discount', () => {
    const form = new Cart();

    const link: Standard[] = [milkProduct, breadProduct];

    expect(form.discount(link, 20)).toBe(104);
});

test('remove', () => {
    const form = new Cart();

    form.add(milkProduct);
    form.add(breadProduct);

    form.remove(milkProduct);

    expect(form.products.length).toBe(1);
})