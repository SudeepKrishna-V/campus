import React, { useState } from 'react';
import { KAGGLE_PLACEMENT_DATASET, KagglePlacementRecord } from '../../data/kagglePlacementData';
import { Database, TrendingUp, Award, DollarSign, Download, Filter, Search, CheckCircle2, XCircle, BarChart3, Briefcase } from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Placed' | 'Not Placed'>('All');
  const [specFilter, setSpecFilter] = useState<'All' | 'Mkt&Fin' | 'Mkt&HR'>('All');

  const filteredData = KAGGLE_PLACEMENT_DATASET.filter(item => {
    const matchesSearch = item.degree_t.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.specialisation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.hsc_s.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' ? true : item.status === statusFilter;
    const matchesSpec = specFilter === 'All' ? true : item.specialisation === specFilter;
    return matchesSearch && matchesStatus && matchesSpec;
  });

  const totalStudents = KAGGLE_PLACEMENT_DATASET.length;
  const placedStudents = KAGGLE_PLACEMENT_DATASET.filter(d => d.status === 'Placed').length;
  const placementRate = ((placedStudents / totalStudents) * 100).toFixed(1);
  const avgSalary = (
    KAGGLE_PLACEMENT_DATASET.filter(d => d.status === 'Placed')
      .reduce((acc, curr) => acc + curr.salary, 0) / placedStudents
  ).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

  const avgDegreePct = (
    KAGGLE_PLACEMENT_DATASET.reduce((acc, curr) => acc + curr.degree_p, 0) / totalStudents
  ).toFixed(1);

  const downloadCSV = () => {
    const headers = "sl_no,gender,ssc_p,ssc_b,hsc_p,hsc_b,hsc_s,degree_p,degree_t,workex,etest_p,specialisation,mba_p,status,salary\n";
    const csvRows = KAGGLE_PLACEMENT_DATASET.map(r => 
      `${r.sl_no},${r.gender},${r.ssc_p},${r.ssc_b},${r.hsc_p},${r.hsc_b},${r.hsc_s},${r.degree_p},${r.degree_t},${r.workex},${r.etest_p},${r.specialisation},${r.mba_p},${r.status},${r.salary}`
    ).join("\n");

    const blob = new Blob([headers + csvRows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kaggle_campus_placement_dataset.csv';
    a.click();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="relative rounded-2xl p-6 bg-gradient-to-r from-blue-900/60 via-indigo-900/40 to-slate-900/80 border border-blue-500/20 backdrop-blur-xl shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" /> Kaggle Verified Dataset
              </span>
              <span className="text-xs text-slate-400">Campus Placement Data 2026</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Kaggle Campus Analytics & Placement Model
            </h1>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              Live interactive exploration of the official Kaggle Campus Recruitment dataset. Analyze academic factors, employability scores, and placement outcomes.
            </p>
          </div>

          <button
            onClick={downloadCSV}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-sm shadow-lg shadow-cyan-500/20 transition-all duration-200"
          >
            <Download className="w-4 h-4" /> Download Kaggle CSV
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Total Dataset Size</span>
            <Database className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-2">{totalStudents} <span className="text-xs font-normal text-slate-400">Records</span></div>
          <p className="text-xs text-slate-500 mt-1">Kaggle Placement Benchmark</p>
        </div>

        <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Placement Success Rate</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-400 mt-2">{placementRate}%</div>
          <p className="text-xs text-emerald-500/80 mt-1">{placedStudents} out of {totalStudents} placed</p>
        </div>

        <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Average Placement Package</span>
            <DollarSign className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-amber-300 mt-2">{avgSalary}</div>
          <p className="text-xs text-slate-500 mt-1">Annual compensation avg</p>
        </div>

        <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Avg Undergrad Score</span>
            <Award className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-purple-300 mt-2">{avgDegreePct}%</div>
          <p className="text-xs text-slate-500 mt-1">Sci&Tech & Mgmt degrees</p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search degree, stream..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-950/60 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Filter className="w-3.5 h-3.5" /> Filter Status:
          </div>
          <div className="flex rounded-lg bg-slate-950 p-1 border border-slate-800 text-xs">
            {(['All', 'Placed', 'Not Placed'] as const).map(status => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1 rounded-md font-medium transition-all ${
                  statusFilter === status 
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="flex rounded-lg bg-slate-950 p-1 border border-slate-800 text-xs">
            {(['All', 'Mkt&Fin', 'Mkt&HR'] as const).map(spec => (
              <button
                key={spec}
                onClick={() => setSpecFilter(spec)}
                className={`px-3 py-1 rounded-md font-medium transition-all ${
                  specFilter === spec 
                    ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dataset Table */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-md overflow-hidden shadow-xl">
        <div className="px-6 py-4 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-semibold text-slate-200">Dataset Records ({filteredData.length})</h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">Source: Kaggle/campus-placement-data</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Gender</th>
                <th className="px-4 py-3">10th %</th>
                <th className="px-4 py-3">12th % & Stream</th>
                <th className="px-4 py-3">Degree % & Type</th>
                <th className="px-4 py-3">Work Exp</th>
                <th className="px-4 py-3">E-Test %</th>
                <th className="px-4 py-3">Specialisation</th>
                <th className="px-4 py-3">MBA %</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Package</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredData.map((row) => (
                <tr key={row.sl_no} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-slate-500">#{row.sl_no}</td>
                  <td className="px-4 py-3 font-medium text-slate-200">{row.gender === 'M' ? 'Male' : 'Female'}</td>
                  <td className="px-4 py-3 font-mono">{row.ssc_p}%</td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-slate-200">{row.hsc_p}%</span>
                    <span className="text-[10px] text-slate-400 block">{row.hsc_s} ({row.hsc_b})</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-slate-200">{row.degree_p}%</span>
                    <span className="text-[10px] text-cyan-400 block">{row.degree_t}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] ${row.workex === 'Yes' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-800 text-slate-400'}`}>
                      {row.workex}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-indigo-300">{row.etest_p}%</td>
                  <td className="px-4 py-3 font-medium text-slate-300">{row.specialisation}</td>
                  <td className="px-4 py-3 font-mono text-purple-300">{row.mba_p}%</td>
                  <td className="px-4 py-3">
                    {row.status === 'Placed' ? (
                      <span className="flex items-center gap-1 text-emerald-400 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Placed
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-rose-400 font-medium">
                        <XCircle className="w-3.5 h-3.5" /> Not Placed
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-medium text-amber-300">
                    {row.salary > 0 ? `$${row.salary.toLocaleString()}` : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
