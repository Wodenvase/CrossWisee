import React, { useState, useEffect } from 'react';
import { Package, Globe, Percent, FileCheck, BarChart3, PieChart, TrendingUp, Users } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RePieChart, Pie, Cell, LineChart, Line } from 'recharts';
import StatsCard from '../components/dashboard/StatsCard';
import { loadProductsFromJSON, JSONProduct } from '../utils/jsonUtils';
import { useAppStore } from '../store/appStore';
import { Link } from 'react-router-dom';

const monthlyExports = [
  { month: 'Jan', value: 45000 },
  { month: 'Feb', value: 52000 },
  { month: 'Mar', value: 48000 },
  { month: 'Apr', value: 61000 },
  { month: 'May', value: 55000 },
  { month: 'Jun', value: 67000 }
];

const topDestinations = [
  { country: 'USA', value: 35, orders: 145 },
  { country: 'UK', value: 25, orders: 98 },
  { country: 'Germany', value: 20, orders: 76 },
  { country: 'Canada', value: 12, orders: 45 },
  { country: 'Australia', value: 8, orders: 32 }
];

const COLORS = ['#FF9900', '#FFB444', '#E88B00', '#CC7A00', '#B36B00'];

export default function Dashboard() {
  const { products: userProducts, orders } = useAppStore();
  const [products, setProducts] = useState<JSONProduct[]>([]);
  const [categoryData, setCategoryData] = useState<any[]>([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [avgDutyRate, setAvgDutyRate] = useState(0);

  useEffect(() => {
    loadProductsFromJSON().then(products => {
      setProducts(products);
      setTotalProducts(products.length);
      
      // Calculate average duty rate
      const avgDuty = products.reduce((sum, p) => sum + p.dutyRate, 0) / products.length;
      setAvgDutyRate(avgDuty);

      // Calculate category distribution
      const categoryCount = products.reduce((acc, product) => {
        acc[product.category] = (acc[product.category] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const categoryChartData = Object.entries(categoryCount).map(([category, count]) => ({
        name: category,
        value: count
      }));
      setCategoryData(categoryChartData);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 sm:px-0">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-amazon-gray-dark">Export Dashboard</h1>
            <p className="text-gray-600 mt-2">Monitor your global trade performance</p>
          </div>
          <div className="flex space-x-3">
            <Link 
              to="/orders"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-amazon-orange hover:bg-amazon-orange-dark transition-colors"
            >
              <Package className="h-4 w-4 mr-2" />
              New Export
            </Link>
            <Link 
              to="/documents"
              className="inline-flex items-center px-4 py-2 border-2 border-amazon-orange rounded-lg text-sm font-medium text-amazon-orange hover:bg-amazon-orange hover:text-white transition-colors"
            >
              <FileCheck className="h-4 w-4 mr-2" />
              Generate Report
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Products"
            value={userProducts.length}
            icon={Package}
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Countries Served"
            value="50+"
            icon={Globe}
            trend={{ value: 8, isPositive: true }}
          />
          <StatsCard
            title="Average Duty Rate"
            value={`${avgDutyRate.toFixed(1)}%`}
            icon={Percent}
          />
          <StatsCard
            title="Active Orders"
            value={orders.length}
            icon={FileCheck}
            trend={{ value: 15, isPositive: true }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-amazon-gray-dark">Monthly Export Value</h2>
              <TrendingUp className="h-6 w-6 text-amazon-orange" />
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyExports}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`₹${value}`, 'Export Value']} />
                  <Line type="monotone" dataKey="value" stroke="#FF9900" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-amazon-gray-dark">Top Export Destinations</h2>
              <BarChart3 className="h-6 w-6 text-amazon-orange" />
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topDestinations}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="country" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`${value}%`, 'Market Share']} />
                  <Bar dataKey="value" fill="#FF9900" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-amazon-gray-dark">Product Categories</h2>
              <PieChart className="h-6 w-6 text-amazon-orange" />
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RePieChart>
                  <Pie
                    data={categoryData}
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RePieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {categoryData.slice(0, 6).map((entry, index) => (
                <div key={entry.name} className="flex items-center text-sm">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="text-gray-600 truncate">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-amazon-gray-dark">Recent Activity</h2>
              <Users className="h-6 w-6 text-amazon-orange" />
            </div>
            <div className="space-y-4">
              {orders.length > 0 ? (
                orders.slice(-4).map((order, index) => (
                  <div key={order.id} className="flex items-center p-4 bg-amazon-gray-light rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    <div>
                      <p className="font-medium text-amazon-gray-dark">Order #{order.id.slice(-6)} {order.status}</p>
                      <p className="text-sm text-gray-500">
                        {order.items.length} items - ₹{order.total.toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex items-center p-4 bg-amazon-gray-light rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <div>
                    <p className="font-medium text-amazon-gray-dark">Welcome to CrossWise!</p>
                    <p className="text-sm text-gray-500">Create your first order to get started</p>
                </div>
              </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}