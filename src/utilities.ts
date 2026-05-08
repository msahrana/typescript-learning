/** Utility Types */

type TProduct = {
    id: number;
    name: string;
    price: string;
    stock: number;
    color?: string;
};

type ProductSummary = Pick<TProduct, 'id' | 'name' | 'price'>;

type ProductWithoutStock = Omit<TProduct, 'stock' | 'color'>;

type ProductWithColor = Required<TProduct>;

const product1: ProductWithColor = {
    id: 222,
    name: 'Mouse',
    price: '20',
    stock: 100,
    color: 'black',
};

type OptionProduct = Partial<TProduct>;
type ProductReadonly = Readonly<TProduct>;

const emptyObj: Record<string, unknown> = {};

const product2 = {
    id: 222,
    name: 'Mouse',
    price: '20',
};
