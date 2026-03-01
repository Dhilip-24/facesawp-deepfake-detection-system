
import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

const data = [
  { name: 'Accuracy', value: 98.4, color: '#D4AF37' },
  { name: 'Remaining', value: 1.6, color: '#1A1A1A' },
];

const Stats: React.FC = () => {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-bold text-white mb-6">Proven Enterprise Performance</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Our neural network is trained on over 2 petabytes of synthetic and organic facial data, ensuring the lowest false-positive rate in the industry.
            </p>
            <div className="space-y-6">
              {[
                { label: 'Latency', value: '3ms' },
                { label: 'Uptime', value: '99.99%' },
                { label: 'Reduction in Abuse', value: '87%' }
              ].map((stat) => (
                <div key={stat.label} className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-gray-500 font-medium uppercase tracking-wider text-sm">{stat.label}</span>
                  <span className="text-gold font-bold text-xl">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group">
              <div className="flex flex-col items-center">
                <div className="w-48 h-48 relative">
                   <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        startAngle={90}
                        endAngle={450}
                      >
                        {data.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#121212', border: '1px solid #D4AF37', color: '#fff' }}
                        itemStyle={{ color: '#D4AF37' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-white">98%</span>
                    <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Accuracy</span>
                  </div>
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">Detection Precision</h3>
                <p className="mt-2 text-center text-gray-500 text-sm">Industry-leading verification rate across all major generative AI frameworks.</p>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-3xl bg-gradient-to-br from-[#121212] to-black">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-white font-bold text-lg">Daily Block Rate</h3>
                  <p className="text-gray-500 text-sm italic">Live ecosystem status</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                </div>
              </div>
              
              <div className="space-y-4">
                {[45, 62, 58, 74, 91].map((h, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <span className="text-xs text-gray-600 font-mono">0{i+1}:00</span>
                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full gold-gradient shadow-[0_0_10px_rgba(212,175,55,0.4)]" 
                        style={{ width: `${h}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gold font-bold">{h}k</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-xs text-gray-500 leading-relaxed">
                * Based on global traffic monitoring from Tier 1 enterprise deployments.
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Stats;
