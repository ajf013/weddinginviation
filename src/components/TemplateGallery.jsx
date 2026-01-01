import React, { useState } from 'react';
import { templates } from '../data/templates';
import GlassCard from './GlassCard';
import { Search } from 'lucide-react';

const TemplateGallery = ({ onSelect }) => {
    const [filter, setFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTemplates = templates.filter(t => {
        const matchesCategory = filter === 'All' || t.category === filter;
        const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const categories = ['All', ...new Set(templates.map(t => t.category))];

    return (
        <div className="space-y-6 md:space-y-8 pb-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex gap-2 overflow-x-auto pb-4 w-full md:w-auto -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar snap-x">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-4 py-2 rounded-full backdrop-blur-md transition-all whitespace-nowrap text-sm md:text-base snap-start ${filter === cat
                                ? 'bg-pink-600 text-white shadow-lg'
                                : 'bg-white/40 text-gray-800 hover:bg-white/60'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search templates..."
                        className="w-full pl-10 pr-4 py-2 rounded-full border-none bg-white/50 focus:bg-white/70 focus:ring-2 focus:ring-pink-500 outline-none placeholder-gray-600 shadow-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredTemplates.map((template) => (
                    <GlassCard
                        key={template.id}
                        hoverEffect={true}
                        className="group relative overflow-hidden p-0 h-full flex flex-col min-h-[300px]"
                        onClick={() => onSelect(template)}
                    >
                        <div className="relative h-64 overflow-hidden">
                            <img
                                src={template.preview}
                                alt={template.name}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                                <span className="bg-white/20 backdrop-blur-md text-white px-6 py-2 rounded-full border border-white/30 font-medium">
                                    Customize
                                </span>
                            </div>
                        </div>
                        <div className="p-4 flex-grow bg-white/30 backdrop-blur-sm">
                            <h3 className="text-lg font-bold text-gray-900">{template.name}</h3>
                            <p className="text-sm text-gray-700">{template.category}</p>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </div>
    );
};

export default TemplateGallery;
