export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
}

export const MENU: MenuItem[] = [
  {
    id: '1',
    name: 'Pizza Calabresa',
    price: '39,90',
    description: 'Pizza com calabresa, queijo e cebola.',
    image: 'https://blog.biglar.com.br/wp-content/uploads/2023/06/iStock-1212512019.jpg',
  },
  {
    id: '2',
    name: 'Hambúrguer Artesanal',
    price: '29,90',
    description: 'Hambúrguer com carne, queijo e molho especial.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349',
  },
  {
    id: '3',
    name: 'Sushi Combo',
    price: '49,90',
    description: 'Combo com peças variadas de sushi.',
    image: 'https://img0.didiglobal.com/static/soda_public/7d0eb0dd6bffa2a2974d494f1870024d.jpg3358064831',
  },
];