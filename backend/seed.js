const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const Car = require('./models/Car');
const User = require('./models/User');

const cars = [
  {
    name: 'Toyota Camry',
    brand: 'Toyota',
    model: 'Camry',
    year: 2023,
    type: 'Sedan',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    pricePerDay: 2500,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80',
    description: 'A comfortable and reliable sedan perfect for city and highway drives.',
    features: ['Bluetooth', 'Backup Camera', 'Cruise Control', 'Lane Assist', 'Apple CarPlay'],
    available: true,
    rating: 4.7,
    location: 'Mysuru, Karnataka',
  },
  {
    name: 'BMW 5 Series',
    brand: 'BMW',
    model: '5 Series',
    year: 2023,
    type: 'Luxury',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    pricePerDay: 7500,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
    description: 'Ultimate driving experience with luxury and performance.',
    features: ['Sunroof', 'Leather Seats', 'Heads-Up Display', 'Parking Assist', 'Ambient Lighting'],
    available: true,
    rating: 4.9,
    location: 'Mysuru, Karnataka',
  },
  {
    name: 'Mahindra Thar',
    brand: 'Mahindra',
    model: 'Thar',
    year: 2023,
    type: 'SUV',
    transmission: 'Manual',
    fuel: 'Diesel',
    seats: 4,
    pricePerDay: 3500,
    image:  'https://images.unsplash.com/photo-1633867179970-c54688bcfa33?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'The ultimate off-road SUV for adventure seekers.',
    features: ['4x4', 'Roll Cage', 'Off-road Tyres', 'Adventure Mode', 'Convertible Roof'],
    available: true,
    rating: 4.8,
    location: 'Mysuru, Karnataka',
  },
  {
    name: 'Hyundai Creta',
    brand: 'Hyundai',
    model: 'Creta',
    year: 2023,
    type: 'SUV',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    pricePerDay: 2800,
    image: 'https://images.unsplash.com/photo-1676282483835-5a378df71c3f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'India\'s favourite SUV with modern features and great comfort.',
    features: ['Sunroof', 'Ventilated Seats', 'Wireless Charging', 'BOSE Sound', 'BlueLink'],
    available: true,
    rating: 4.6,
    location: 'Mysuru, Karnataka',
  },
  {
    name: 'Tesla Model 3',
    brand: 'Tesla',
    model: 'Model 3',
    year: 2023,
    type: 'Electric',
    transmission: 'Automatic',
    fuel: 'Electric',
    seats: 5,
    pricePerDay: 6000,
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80',
    description: 'The future of driving — pure electric, zero emissions, full performance.',
    features: ['Autopilot', '15" Touchscreen', 'Over-the-air Updates', 'Fast Charging', 'Premium Audio'],
    available: true,
    rating: 4.9,
    location: 'Mysuru, Karnataka',
  },
  {
    name: 'Maruti Swift',
    brand: 'Maruti Suzuki',
    model: 'Swift',
    year: 2023,
    type: 'Hatchback',
    transmission: 'Manual',
    fuel: 'Petrol',
    seats: 5,
    pricePerDay: 1200,
    image:'https://images.unsplash.com/photo-1699862335489-36f7dec55c0e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'Zippy, fuel-efficient hatchback perfect for city driving.',
    features: ['Touchscreen', 'Rear Camera', 'Keyless Entry', 'USB Charging', 'Smart Play'],
    available: true,
    rating: 4.4,
    location: 'Mysuru, Karnataka',
  },
  {
    name: 'Audi A4',
    brand: 'Audi',
    model: 'A4',
    year: 2023,
    type: 'Luxury',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    pricePerDay: 8000,
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
    description: 'Sophistication meets performance in this premium German sedan.',
    features: ['Virtual Cockpit', 'Bang & Olufsen Audio', 'Matrix LED', 'Quattro AWD', 'Adaptive Cruise'],
    available: true,
    rating: 4.8,
    location: 'Mysuru, Karnataka',
  },
  {
    name: 'Tata Nexon EV',
    brand: 'Tata',
    model: 'Nexon EV',
    year: 2023,
    type: 'Electric',
    transmission: 'Automatic',
    fuel: 'Electric',
    seats: 5,
    pricePerDay: 2200,
    image: 'https://images.unsplash.com/photo-1641289163853-f0fdf2c48ede?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'India\'s best-selling electric SUV with impressive range.',
    features: ['400km Range', 'Fast Charge', 'Connected Car Tech', 'Sunroof', 'JBL Sound'],
    available: true,
    rating: 4.5,
    location: 'Mysuru, Karnataka',
  },
  {
    name: 'Rolls royce ghost',
    brand: 'Rolls Royce',
    model: 'Ghost',
    year: 2025,
    type: 'Luxury',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    pricePerDay: 12500,
    image: 'https://images.unsplash.com/photo-1668165681976-17558021cd34?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'India\'s most luxurious sedan with high comfort.',
    features: ['Virtual Cockpit', 'Bang & Olufsen Audio', 'Matrix LED', 'Quattro AWD', 'Adaptive Cruise'],
    available: true,
    rating: 4.9,
    location: 'Bangalore, Karnataka',
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ Connected to MongoDB');

  await Car.deleteMany({});
  await Car.insertMany(cars);
  console.log(`✅ Seeded ${cars.length} cars`);

  // Create admin user
  const existing = await User.findOne({ email: 'admin@carrental.com' });
  if (!existing) {
    const hashed = await bcrypt.hash('Admin@123', 10);
    await User.create({ name: 'Admin', email: 'admin@carrental.com', password: hashed, role: 'admin' });
    console.log('✅ Admin user created: admin@carrental.com / Admin@123');
  }

  await mongoose.disconnect();
  console.log('🎉 Seeding complete!');
}

seed().catch(err => { console.error(err); process.exit(1); });
