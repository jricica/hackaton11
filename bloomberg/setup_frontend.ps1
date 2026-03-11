$ErrorActionPreference = "Stop"

cd C:\hackaton11\bloomberg
npx -y create-vite@latest frontend --template react-ts
cd frontend
npm install
npm install @tailwindcss/vite tailwindcss swr recharts date-fns react-router-dom axios lucide-react clsx tailwind-merge framer-motion

echo "Frontend setup complete"
