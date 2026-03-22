#!/bin/bash
echo "========================================"
echo "  DriveLux Car Rental - Setup Script"
echo "========================================"
echo ""

echo "[1/4] Installing backend packages..."
cd backend
npm install
if [ $? -ne 0 ]; then
  echo "ERROR: Backend npm install failed!"
  exit 1
fi

echo ""
echo "[2/4] Seeding database with cars and admin user..."
node seed.js
if [ $? -ne 0 ]; then
  echo "ERROR: Seeding failed! Check your MongoDB connection string in backend/.env"
  exit 1
fi

echo ""
echo "[3/4] Installing frontend packages..."
cd ../frontend
npm install
if [ $? -ne 0 ]; then
  echo "ERROR: Frontend npm install failed!"
  exit 1
fi

echo ""
echo "========================================"
echo "  Setup Complete!"
echo "========================================"
echo ""
echo "To run the project, open TWO terminals:"
echo ""
echo "  Terminal 1 (Backend):"
echo "    cd backend && npm run dev"
echo ""
echo "  Terminal 2 (Frontend):"
echo "    cd frontend && npm start"
echo ""
echo "Admin login: admin@carrental.com / Admin@123"
