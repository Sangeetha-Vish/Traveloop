import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

import {
  Wallet,
  Plane,
  Hotel,
  Utensils,
  Ticket,
  AlertTriangle,
} from 'lucide-react';

const Budget = () => {

  const budgetData = [
    { name: 'Transport', value: 20000 },
    { name: 'Stay', value: 35000 },
    { name: 'Meals', value: 12000 },
    { name: 'Activities', value: 15000 },
  ];

  const totalCost = budgetData.reduce(
    (acc, item) => acc + item.value,
    0
  );

  const averagePerDay = Math.round(totalCost / 7);

  const COLORS = ['#111111', '#444444', '#777777', '#AAAAAA'];

  return (
    <div className="min-h-screen bg-editorial-cream text-editorial-ink p-8">

      {/* Header */}
      <div className="mb-14">
        <p className="uppercase tracking-[0.4em] text-xs font-black text-editorial-gray mb-3">
          Smart Travel Finance
        </p>

        <h1 className="text-5xl font-serif font-black tracking-tight">
          Trip Budget Overview
        </h1>

        <p className="text-editorial-gray mt-4 text-lg">
          Monitor expenses and stay within your travel budget.
        </p>
      </div>

      {/* Total Budget Card */}
      <div className="bg-white border border-editorial-gray shadow-lg p-10 mb-12">
        <div className="flex items-center gap-4 mb-6">
          <Wallet className="w-8 h-8" />

          <h2 className="text-3xl font-bold">
            Estimated Total Cost
          </h2>
        </div>

        <h1 className="text-6xl font-black tracking-tight">
          ₹{totalCost.toLocaleString('en-IN')}
        </h1>

        <p className="text-editorial-gray mt-3 text-lg">
          Approximate spending for your entire journey
        </p>
      </div>

      {/* Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">

        {/* Transport */}
        <div className="bg-white border border-editorial-gray p-6 shadow-md">
          <Plane className="w-8 h-8 mb-5" />

          <p className="uppercase text-xs tracking-widest font-black text-editorial-gray mb-2">
            Transport
          </p>

          <h2 className="text-3xl font-bold">
            ₹20,000
          </h2>
        </div>

        {/* Stay */}
        <div className="bg-white border border-editorial-gray p-6 shadow-md">
          <Hotel className="w-8 h-8 mb-5" />

          <p className="uppercase text-xs tracking-widest font-black text-editorial-gray mb-2">
            Stay
          </p>

          <h2 className="text-3xl font-bold">
            ₹35,000
          </h2>
        </div>

        {/* Meals */}
        <div className="bg-white border border-editorial-gray p-6 shadow-md">
          <Utensils className="w-8 h-8 mb-5" />

          <p className="uppercase text-xs tracking-widest font-black text-editorial-gray mb-2">
            Meals
          </p>

          <h2 className="text-3xl font-bold">
            ₹12,000
          </h2>
        </div>

        {/* Activities */}
        <div className="bg-white border border-editorial-gray p-6 shadow-md">
          <Ticket className="w-8 h-8 mb-5" />

          <p className="uppercase text-xs tracking-widest font-black text-editorial-gray mb-2">
            Activities
          </p>

          <h2 className="text-3xl font-bold">
            ₹15,000
          </h2>
        </div>

      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">

        {/* Pie Chart */}
        <div className="bg-white border border-editorial-gray shadow-lg p-8">

          <h2 className="text-2xl font-bold mb-8">
            Expense Distribution
          </h2>

          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>

                <Pie
                  data={budgetData}
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  dataKey="value"
                  label
                >
                  {budgetData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip />

              </PieChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* Bar Chart */}
        <div className="bg-white border border-editorial-gray shadow-lg p-8">

          <h2 className="text-2xl font-bold mb-8">
            Cost Breakdown
          </h2>

          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={budgetData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <Bar dataKey="value" fill="#111111" />

              </BarChart>

            </ResponsiveContainer>
          </div>

        </div>

      </div>

      {/* Insights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Average Per Day */}
        <div className="bg-white border border-editorial-gray p-8 shadow-lg">

          <h2 className="text-2xl font-bold mb-4">
            Daily Average Spend
          </h2>

          <h1 className="text-5xl font-black">
            ₹{averagePerDay.toLocaleString('en-IN')}
          </h1>

          <p className="text-editorial-gray mt-4">
            Estimated average spending per travel day.
          </p>

        </div>

        {/* Alert */}
        <div className="bg-red-50 border border-red-200 p-8 shadow-lg">

          <div className="flex items-center gap-3 mb-5">

            <AlertTriangle className="w-7 h-7 text-red-700" />

            <h2 className="text-2xl font-bold text-red-800">
              Budget Alert
            </h2>

          </div>

          <p className="text-red-700 text-lg leading-relaxed">
            Activities in Bali exceed your planned daily budget
            by ₹3,000. Consider adjusting premium experiences.
          </p>

        </div>

      </div>

    </div>
  );
};

export default Budget;