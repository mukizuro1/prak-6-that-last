// db/seed.ts
import { db } from '@/lib/db';
import { products, categories } from './schema';

const categoriesData = [
  { name: 'Пицца', slug: 'pizza' },
  { name: 'Паста', slug: 'pasta' },
  { name: 'Супы', slug: 'soups' },
  { name: 'Салаты', slug: 'salads' },
  { name: 'Напитки', slug: 'drinks' },
  { name: 'Десерты', slug: 'desserts' },
  { name: 'Бакалея', slug: 'groceries' },
  { name: 'Антипасти', slug: 'antipasti' },
];

const productsData = [
  // Пицца
  { name: 'Маргарита', description: 'Томатный соус, моцарелла, базилик, оливковое масло', price: 450, weight: 350, imageUrl: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=300', category: 'Пицца', isNew: false },
  { name: 'Пепперони', description: 'Томатный соус, моцарелла, пепперони, орегано', price: 520, weight: 380, imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300', category: 'Пицца', isNew: false },
  { name: 'Четыре сыра', description: 'Сливочный соус, моцарелла, пармезан, горгонзола, дор блю', price: 580, weight: 360, imageUrl: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=300', category: 'Пицца', isNew: true },
  { name: 'Гавайская', description: 'Томатный соус, моцарелла, курица, ананас', price: 550, weight: 370, imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300', category: 'Пицца', isNew: false },
  { name: 'Мясная', description: 'Томатный соус, моцарелла, бекон, пепперони, ветчина', price: 620, weight: 400, imageUrl: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=300', category: 'Пицца', isNew: false },
  
  // Паста
  { name: 'Карбонара', description: 'Спагетти, бекон, яйцо, пармезан, сливочный соус, черный перец', price: 480, weight: 320, imageUrl: 'https://images.unsplash.com/photo-1645112411344-0c6cf025c5d8?w=300', category: 'Паста', isNew: false },
  { name: 'Болоньезе', description: 'Спагетти, мясной соус из говядины, томаты, пармезан', price: 490, weight: 350, imageUrl: 'https://images.unsplash.com/photo-1622973536968-3ead9e780960?w=300', category: 'Паста', isNew: false },
  { name: 'Альфредо с курицей', description: 'Феттуччине, курица, сливочный соус, пармезан, чеснок', price: 510, weight: 340, imageUrl: 'https://images.unsplash.com/photo-1645112411344-0c6cf025c5d8?w=300', category: 'Паста', isNew: false },
  { name: 'Песто', description: 'Тальятелле, соус песто, кедровые орешки, пармезан', price: 530, weight: 330, imageUrl: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=300', category: 'Паста', isNew: true },
  { name: 'Морепродукты', description: 'Лингуине, креветки, мидии, кальмары, томатный соус', price: 680, weight: 360, imageUrl: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=300', category: 'Паста', isNew: false },
  
  // Супы
  { name: 'Томатный суп', description: 'Томатный суп с базиликом и сливками, гренки', price: 320, weight: 300, imageUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300', category: 'Супы', isNew: false },
  { name: 'Грибной крем-суп', description: 'Шампиньоны, сливки, картофель, гренки', price: 350, weight: 300, imageUrl: 'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=300', category: 'Супы', isNew: false },
  
  // Салаты
  { name: 'Цезарь с курицей', description: 'Курица, салат романо, пармезан, соус цезарь, гренки', price: 420, weight: 250, imageUrl: 'https://images.unsplash.com/photo-1550304943-4f24f54dd9ca?w=300', category: 'Салаты', isNew: false },
  { name: 'Греческий салат', description: 'Огурцы, помидоры, фета, маслины, перец, оливковое масло', price: 380, weight: 280, imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=300', category: 'Салаты', isNew: true },
  
  // Напитки
  { name: 'Лимонад домашний', description: 'Свежевыжатый лимон, мята, сахарный сироп, газированная вода', price: 250, weight: 400, imageUrl: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=300', category: 'Напитки', isNew: false },
  { name: 'Морс клюквенный', description: 'Клюква, сахар, вода, мята', price: 220, weight: 400, imageUrl: 'https://images.unsplash.com/photo-1519928861245-46a7b567e4c5?w=300', category: 'Напитки', isNew: false },
  
  // Десерты
  { name: 'Тирамису', description: 'Печенье савоярди, маскарпоне, кофе, какао', price: 350, weight: 150, imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300', category: 'Десерты', isNew: false },
  { name: 'Чизкейк Нью-Йорк', description: 'Сливочный сыр, песочное тесто, ягоды', price: 380, weight: 180, imageUrl: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=300', category: 'Десерты', isNew: true },
  
  // Бакалея
  { name: 'Паста сухая', description: 'Домашняя паста из твердых сортов пшеницы, 500г', price: 180, weight: 500, imageUrl: 'https://images.unsplash.com/photo-1589030234087-80e71e6d3d16?w=300', category: 'Бакалея', isNew: false },
  { name: 'Соус Песто', description: 'Соус песто в банке, 200г', price: 250, weight: 200, imageUrl: 'https://images.unsplash.com/photo-1594646355961-9e4e20a09ab0?w=300', category: 'Бакалея', isNew: false },
  
  // Антипасти
  { name: 'Брускетта с томатами', description: 'Гренки, томаты, чеснок, базилик, оливковое масло', price: 290, weight: 200, imageUrl: 'https://images.unsplash.com/photo-1604913148722-17c4a6c5f5f8?w=300', category: 'Антипасти', isNew: false },
  { name: 'Мясное ассорти', description: 'Прошутто, брезаола, салями, пармезан, оливки', price: 590, weight: 250, imageUrl: 'https://images.unsplash.com/photo-1625938144755-5b5c8c768c3e?w=300', category: 'Антипасти', isNew: true },
];

async function seed() {
  console.log('Clearing existing data...');
  await db.delete(products);
  await db.delete(categories);
  
  console.log('Seeding categories...');
  await db.insert(categories).values(categoriesData);
  
  console.log('Seeding products...');
  await db.insert(products).values(productsData);
  
  console.log('Seeding complete!');
}

seed();