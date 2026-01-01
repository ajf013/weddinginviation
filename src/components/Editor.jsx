import React, { useState } from 'react';
import { ArrowLeft, Download, Share2, MapPin, Layout } from 'lucide-react';
import GlassCard from './GlassCard';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { QRCodeCanvas } from 'qrcode.react';
import html2canvas from 'html2canvas';

const Editor = ({ template, onBack }) => {
    // Tabs: 'cover' (Outer Spread details), 'inner' (Inner Spread details)
    const [activeTab, setActiveTab] = useState('cover');

    const [formData, setFormData] = useState({
        en: {
            ...template.defaultText.en,
            frontTitle: template.defaultText.en.frontTitle || "Wedding Invitation",
            inviteLine: template.defaultText.en.inviteLine || '',
            mapUrl: template.defaultText.en.mapUrl || 'https://maps.google.com',
            details: template.defaultText.en.details || `Groom's Parents: ${template.defaultText.en.groomParents}\nBride's Parents: ${template.defaultText.en.brideParents}\n\nDate: ${template.defaultText.en.date}\nVenue: ${template.defaultText.en.venue}`
        },
        ta: {
            ...template.defaultText.ta,
            frontTitle: template.defaultText.ta.frontTitle || "திருமண அழைப்பிதழ்",
            inviteLine: template.defaultText.ta.inviteLine || '',
            mapUrl: template.defaultText.ta.mapUrl || 'https://maps.google.com',
            details: template.defaultText.ta.details || `மணமகன் பெற்றோர்: ${template.defaultText.ta.groomParents}\nமணமகள் பெற்றோர்: ${template.defaultText.ta.brideParents}\n\nநாள்: ${template.defaultText.ta.date}\nஇடம்: ${template.defaultText.ta.venue}`
        }
    });

    const handleInputChange = (lang, e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [lang]: {
                ...prev[lang],
                [name]: value
            }
        }));
    };

    // Helper to update common fields (Date, Groom, Bride) across both languages if needed
    // For now, we'll keep them synced mainly via manual input or just let user edit separately?
    // User probably wants Groom/Bride names consistent but in different scripts.
    // We'll let them strictly edit specific lang fields. 
    // BUT for the Cover (Front Page), we usually use English names or Tamil?
    // Let's assume Front Page uses English Names for the big display, or maybe Mixed?
    // The previous mockup showed English names on front. 
    // We'll map "Cover" inputs to 'en' data for names, but 'frontTitle' to 'ta' if needed.
    // Actually, user said "Front page... with திருமண அழைப்பிதழ்".
    // So Front Page Title is Tamil. Names might be English.

    const captureSpread = async (elementId, fileName) => {
        const element = document.getElementById(elementId);
        if (!element) return;

        try {
            const clone = element.cloneNode(true);
            clone.style.position = 'fixed';
            clone.style.top = '-10000px';
            clone.style.left = '-10000px';
            // A4 Landscape @ 300 DPI
            clone.style.width = '3508px';
            clone.style.height = '2480px';
            clone.style.zIndex = '-1';
            clone.style.transform = 'none'; // reset any scaling
            document.body.appendChild(clone);

            // Wait for images
            await new Promise(resolve => setTimeout(resolve, 500));

            const canvas = await html2canvas(clone, {
                scale: 1, // 1:1 scale since we set high px dimensions
                useCORS: true,
                backgroundColor: '#ffffff',
                logging: false
            });

            document.body.removeChild(clone);

            const link = document.createElement('a');
            link.download = fileName;
            link.href = canvas.toDataURL('image/png');
            link.click();
        } catch (err) {
            console.error("Download failed:", err);
            alert("Failed to download image. Please try again.");
        }
    };

    const handleDownload = async () => {
        await captureSpread('preview-outer', `${formData.en.groom}_${formData.en.bride}_Outer_Spread.png`);
        await captureSpread('preview-inner', `${formData.en.groom}_${formData.en.bride}_Inner_Spread.png`);
    };

    const handleShare = () => {
        const shareData = {
            id: template.id,
            lang: 'en', // default
            data: formData // Store WHOLE form data now for bilingual
        };
        const encodedData = btoa(JSON.stringify(shareData));
        const url = `${window.location.origin}/?share=${encodedData}`;

        navigator.clipboard.writeText(url).then(() => {
            alert('Link copied to clipboard! You can share this URL.');
        });
    };

    const cardStyle = {
        backgroundImage: `url(${template.preview})`,
        filter: template.filter || 'none'
    };

    return (
        <div className="flex flex-col lg:flex-row gap-8 items-start h-full">
            {/* Editor Sidebar */}
            <GlassCard className="w-full lg:w-1/3 lg:sticky lg:top-24 max-h-[calc(100vh-120px)] overflow-y-auto no-scrollbar">
                <div className="flex items-center gap-4 mb-6">
                    <button onClick={onBack} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                        <ArrowLeft className="w-6 h-6" />
                    </button>
                    <h2 className="text-xl font-bold">Customize Invitation</h2>
                </div>

                {/* Tabs */}
                <div className="flex bg-white/20 rounded-lg p-1 mb-6">
                    <button onClick={() => setActiveTab('cover')} className={`flex-1 py-2 px-2 text-sm md:text-base rounded-md font-medium transition-all ${activeTab === 'cover' ? 'bg-white shadow text-pink-700' : 'text-gray-700 hover:bg-white/10'}`}>Cover (Outer)</button>
                    <button onClick={() => setActiveTab('inner')} className={`flex-1 py-2 px-2 text-sm md:text-base rounded-md font-medium transition-all ${activeTab === 'inner' ? 'bg-white shadow text-pink-700' : 'text-gray-700 hover:bg-white/10'}`}>Inside (Inner)</button>
                </div>

                <div className="space-y-6">
                    {activeTab === 'cover' && (
                        <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
                            <div className="border-b border-gray-200 pb-2">
                                <h3 className="text-xs uppercase tracking-wider font-bold text-gray-500 mb-4">Front Page Details</h3>
                                <label className="block text-sm font-semibold text-gray-800 mb-2">Title (Tamil)</label>
                                <input type="text" name="frontTitle" value={formData.ta.frontTitle} onChange={(e) => handleInputChange('ta', e)} className="w-full px-4 py-3 rounded-xl bg-white/60 border border-white/40 focus:ring-2 focus:ring-pink-500 outline-none transition-all shadow-sm mb-4" />

                                <div className="flex gap-4 mb-2">
                                    <div className="flex-1">
                                        <label className="block text-sm font-semibold text-gray-800 mb-2">Groom (English)</label>
                                        <input type="text" name="groom" value={formData.en.groom} onChange={(e) => handleInputChange('en', e)} className="w-full px-4 py-3 rounded-xl bg-white/60 border border-white/40 focus:ring-2 focus:ring-pink-500 outline-none transition-all shadow-sm" />
                                    </div>
                                    <div className="flex-1">
                                        <label className="block text-sm font-semibold text-gray-800 mb-2">Bride (English)</label>
                                        <input type="text" name="bride" value={formData.en.bride} onChange={(e) => handleInputChange('en', e)} className="w-full px-4 py-3 rounded-xl bg-white/60 border border-white/40 focus:ring-2 focus:ring-pink-500 outline-none transition-all shadow-sm" />
                                    </div>
                                </div>
                                <label className="block text-sm font-semibold text-gray-800 mb-2">Date (English)</label>
                                <input type="text" name="date" value={formData.en.date} onChange={(e) => handleInputChange('en', e)} className="w-full px-4 py-3 rounded-xl bg-white/60 border border-white/40 focus:ring-2 focus:ring-pink-500 outline-none transition-all shadow-sm" />
                            </div>
                        </div>
                    )}

                    {activeTab === 'inner' && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                            {/* Tamil Section */}
                            <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-100">
                                <h3 className="text-sm uppercase tracking-wider font-bold text-orange-800 mb-4 flex items-center gap-2">
                                    <span>Left Side (Tamil)</span>
                                </h3>
                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-600 mb-1">Invite Line</label>
                                        <textarea name="inviteLine" rows="2" value={formData.ta.inviteLine} onChange={(e) => handleInputChange('ta', e)} className="w-full px-3 py-2 rounded-lg bg-white border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none resize-none" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-600 mb-1">Details (Parents, Date, Venue)</label>
                                        <textarea name="details" rows="6" value={formData.ta.details} onChange={(e) => handleInputChange('ta', e)} className="w-full px-3 py-2 rounded-lg bg-white border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none resize-none" />
                                    </div>
                                </div>
                            </div>

                            {/* English Section */}
                            <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                                <h3 className="text-sm uppercase tracking-wider font-bold text-blue-800 mb-4 flex items-center gap-2">
                                    <span>Right Side (English)</span>
                                </h3>
                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-600 mb-1">Invite Line</label>
                                        <textarea name="inviteLine" rows="2" value={formData.en.inviteLine} onChange={(e) => handleInputChange('en', e)} className="w-full px-3 py-2 rounded-lg bg-white border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-600 mb-1">Details (Parents, Date, Venue)</label>
                                        <textarea name="details" rows="6" value={formData.en.details} onChange={(e) => handleInputChange('en', e)} className="w-full px-3 py-2 rounded-lg bg-white border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-600 mb-1">Map URL</label>
                                        <input type="text" name="mapUrl" value={formData.en.mapUrl} onChange={(e) => handleInputChange('en', e)} className="w-full px-3 py-2 rounded-lg bg-white border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="sticky bottom-0 pt-4 bg-gradient-to-t from-white/20 p-2 space-y-2">
                        <button onClick={handleDownload} className="w-full bg-white/80 hover:bg-white text-gray-800 font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm border border-gray-200">
                            <Download className="w-5 h-5" /> Download Spreads
                        </button>
                        <button onClick={handleShare} className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg">
                            <Share2 className="w-5 h-5" /> Copy Share Link
                        </button>
                    </div>
                </div>
            </GlassCard>

            {/* Preview Area - Spreads */}
            <div className="flex-1 w-full flex flex-col items-center gap-12 p-2 md:p-8 overflow-y-auto pb-48">

                {/* 1. Outer Spread (Back - Front) */}
                <div className="w-full max-w-6xl">
                    <h3 className="text-white text-center mb-4 font-bold opacity-80 uppercase tracking-widest">Outer Spread (Back & Front)</h3>
                    <div id="preview-outer" className="flex flex-row w-full bg-white shadow-2xl relative" style={{ aspectRatio: '297/210' }}>
                        {/* We force aspect ratio to A4 Landscape */}

                        {/* LEFT: BACK PAGE */}
                        <div className="w-1/2 h-full relative overflow-hidden border-r border-gray-200/20">
                            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${template.backPattern})` }}></div>
                            <div className="relative z-10 h-full flex flex-col items-center justify-end p-12">
                                <div className="bg-white/90 p-4 lg:p-6 rounded-xl shadow-lg backdrop-blur-md mb-12 transform scale-75 lg:scale-100">
                                    <p className="text-xs lg:text-sm uppercase tracking-widest font-bold text-gray-500 mb-2 text-center">With Best Compliments From</p>
                                    <p className="text-lg lg:text-xl font-bold text-pink-700 text-center" style={{ fontFamily: 'var(--font-script)' }}>Friends & Relatives</p>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: FRONT PAGE */}
                        <div className="w-1/2 h-full relative overflow-hidden">
                            <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style={cardStyle}></div>
                            <div className="relative z-10 h-full flex flex-col items-center justify-center p-4 lg:p-8 border-[12px] border-double border-yellow-600/20 m-2 h-[calc(100%-16px)]">
                                <h1 className="text-2xl lg:text-4xl font-bold text-pink-700 drop-shadow-sm mb-4 lg:mb-8 text-center" style={{ fontFamily: 'var(--font-heading)' }}>
                                    {formData.ta.frontTitle}
                                </h1>
                                <img src={template.illustration} alt="Couple" className="w-32 h-32 lg:w-48 lg:h-48 object-contain mb-4 lg:mb-8 drop-shadow-md" />
                                <div className="space-y-2 text-center">
                                    <p className="text-xl lg:text-2xl font-bold" style={{ fontFamily: 'var(--font-script)', color: template.accentColor }}>{formData.en.groom}</p>
                                    <p className="text-sm font-serif text-gray-600">&</p>
                                    <p className="text-xl lg:text-2xl font-bold" style={{ fontFamily: 'var(--font-script)', color: template.accentColor }}>{formData.en.bride}</p>
                                </div>
                                <p className="mt-8 text-xs lg:text-sm uppercase tracking-widest text-gray-600">{formData.en.date}</p>
                            </div>
                        </div>
                    </div>
                </div>


                {/* 2. Inner Spread (Tamil - English) */}
                <div className="w-full max-w-6xl">
                    <h3 className="text-white text-center mb-4 font-bold opacity-80 uppercase tracking-widest">Inner Spread (Invitation)</h3>
                    <div id="preview-inner" className="flex flex-row w-full bg-white shadow-2xl relative" style={{ aspectRatio: '297/210' }}>

                        {/* LEFT: TAMIL CONTENT */}
                        <div className="w-1/2 h-full relative overflow-hidden border-r border-gray-300">
                            <div className="absolute inset-0 bg-cover bg-center opacity-30" style={cardStyle}></div>
                            <div className="relative z-10 h-full p-4 lg:p-8 flex flex-col justify-center text-center">
                                <div className="space-y-4 mb-4">
                                    <h2 className="text-xl lg:text-2xl font-bold text-pink-800" style={{ fontFamily: 'var(--font-heading)' }}>{formData.ta.title}</h2>
                                    <p className="text-sm lg:text-base font-medium leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                                        {formData.ta.inviteLine}
                                    </p>
                                </div>

                                <div className="space-y-4 my-4">
                                    <div>
                                        <p className="text-xl lg:text-3xl font-bold text-pink-700" style={{ fontFamily: 'var(--font-script)' }}>{formData.ta.groom}</p>
                                        <p className="text-xs text-gray-600 my-1">மற்றும்</p>
                                        <p className="text-xl lg:text-3xl font-bold text-pink-700" style={{ fontFamily: 'var(--font-script)' }}>{formData.ta.bride}</p>
                                    </div>
                                </div>

                                <div className="w-full mt-auto mb-4">
                                    <div className="whitespace-pre-wrap text-xs lg:text-sm font-medium text-gray-700 leading-relaxed bg-white/40 p-2 rounded-lg flex items-end justify-center min-h-[80px]">
                                        {formData.ta.details}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: ENGLISH CONTENT */}
                        <div className="w-1/2 h-full relative overflow-hidden">
                            <div className="absolute inset-0 bg-cover bg-center opacity-30" style={cardStyle}></div>
                            <div className="relative z-10 h-full p-4 lg:p-8 flex flex-col justify-center text-center">
                                <div className="space-y-4 mb-4">
                                    <h2 className="text-xl lg:text-2xl font-bold text-pink-800" style={{ fontFamily: 'var(--font-heading)' }}>{formData.en.title}</h2>
                                    <p className="text-sm lg:text-base font-medium leading-relaxed italic" style={{ fontFamily: 'var(--font-script)' }}>
                                        "{formData.en.inviteLine}"
                                    </p>
                                </div>

                                <div className="space-y-4 my-4">
                                    <div>
                                        <p className="text-xl lg:text-3xl font-bold text-pink-700" style={{ fontFamily: 'var(--font-script)' }}>{formData.en.groom}</p>
                                        <p className="text-sm font-serif text-gray-600 my-1">&</p>
                                        <p className="text-xl lg:text-3xl font-bold text-pink-700" style={{ fontFamily: 'var(--font-script)' }}>{formData.en.bride}</p>
                                    </div>
                                </div>

                                <div className="w-full mt-auto mb-4 flex flex-col items-center">
                                    <div className="whitespace-pre-wrap text-xs lg:text-sm font-medium text-gray-700 leading-relaxed bg-white/40 p-2 rounded-lg w-full mb-2 flex items-end justify-center min-h-[80px]">
                                        {formData.en.details}
                                    </div>
                                    <div className="scale-75">
                                        <QRCodeCanvas value={formData.en.mapUrl} size={48} level={"M"} includeMargin={false} title="Location" />
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default Editor;
