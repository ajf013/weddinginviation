import React from 'react';
import { Heart, Globe, PenTool, Layout } from 'lucide-react';

const About = () => {
    return (
        <div className="max-w-4xl mx-auto p-6 md:p-12 mb-20">
            <div className="text-center mb-16 space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent" style={{ fontFamily: 'var(--font-heading)' }}>
                    About Our Platform
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Crafting beautiful moments through digital elegance. We help you create stunning wedding invitations in seconds.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="glass p-8 rounded-2xl text-center space-y-4 hover:scale-105 transition-transform duration-300">
                    <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto text-pink-600">
                        <PenTool className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold">Live Editing</h3>
                    <p className="text-gray-600">Customize every detail instantly. Change names, dates, and venues with a real-time preview.</p>
                </div>

                <div className="glass p-8 rounded-2xl text-center space-y-4 hover:scale-105 transition-transform duration-300">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto text-purple-600">
                        <Globe className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold">Multi-Language</h3>
                    <p className="text-gray-600">Support for both English and Tamil languages to reach all your loved ones.</p>
                </div>

                <div className="glass p-8 rounded-2xl text-center space-y-4 hover:scale-105 transition-transform duration-300">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto text-blue-600">
                        <Layout className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold">Premium Templates</h3>
                    <p className="text-gray-600">Choose from a variety of professionally designed, floral-themed glassmorphism templates.</p>
                </div>
            </div>

            <div className="mt-20 text-center glass p-8 rounded-2xl">
                <Heart className="w-12 h-12 text-red-500 mx-auto mb-4 animate-bounce" />
                <h2 className="text-2xl font-bold mb-4">Made with Love</h2>
                <p className="text-gray-600">
                    Designed to make your special day even more memorable.
                </p>
            </div>
        </div>
    );
};

export default About;
