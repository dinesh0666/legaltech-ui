import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X, MessageSquare, Globe, ChevronRight, ChevronLeft, ShieldCheck } from 'lucide-react';
import clsx from 'clsx';

export const OnboardingGuide: React.FC = () => {
    const { t, i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const hasSeenOnboarding = localStorage.getItem('onboarding_complete');
        if (!hasSeenOnboarding) {
            setIsOpen(true);
        }
    }, []);

    const handleValidClose = () => {
        localStorage.setItem('onboarding_complete', 'true');
        setIsOpen(false);
    };

    const isRtl = i18n.dir() === 'rtl';

    const slides = [
        {
            icon: <ShieldCheck size={48} className="text-blue-500" />,
            title: t('onboarding_welcome_title', 'Welcome to UAE Legal AI'),
            description: t('onboarding_welcome_desc', 'Your trusted, secure, and intelligent assistant for navigating United Arab Emirates law.'),
        },
        {
            icon: <MessageSquare size={48} className="text-purple-500" />,
            title: t('onboarding_chat_title', 'AI-Powered Chat'),
            description: t('onboarding_chat_desc', 'Ask complex legal questions and get instant, referenced answers based on official regulations.'),
        },
        {
            icon: <Globe size={48} className="text-green-500" />,
            title: t('onboarding_lang_title', 'Bilingual Support'),
            description: t('onboarding_lang_desc', 'Seamlessly switch between English and Arabic to suit your preference.'),
        },
    ];

    const nextSlide = () => {
        if (currentSlide < slides.length - 1) {
            setCurrentSlide(prev => prev + 1);
        } else {
            handleValidClose();
        }
    };

    const prevSlide = () => {
        if (currentSlide > 0) {
            setCurrentSlide(prev => prev - 1);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity duration-300">
            <div className="relative w-full max-w-lg bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden transform transition-all scale-100">

                {/* Close Button */}
                <button
                    onClick={handleValidClose}
                    className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors z-10"
                >
                    <X size={24} />
                </button>

                {/* Content Area */}
                <div className="flex flex-col items-center text-center p-8 pt-12 space-y-6 h-[400px]">

                    {/* Icon Animation Wrapper */}
                    <div className="w-24 h-24 bg-blue-50 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4 transition-transform duration-500 ease-in-out transform hover:scale-110">
                        {slides[currentSlide].icon}
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white transition-opacity duration-300">
                        {slides[currentSlide].title}
                    </h2>

                    <p className="text-gray-600 dark:text-gray-300 max-w-sm transition-opacity duration-300">
                        {slides[currentSlide].description}
                    </p>

                    {/* Dots Indicator */}
                    <div className="flex space-x-2 mt-auto pt-4">
                        {slides.map((_, index) => (
                            <div
                                key={index}
                                className={clsx(
                                    "h-2 rounded-full transition-all duration-300",
                                    currentSlide === index ? "w-8 bg-blue-600" : "w-2 bg-gray-300 dark:bg-gray-600"
                                )}
                            />
                        ))}
                    </div>
                </div>

                {/* Footer / Controls */}
                <div className="p-6 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900">
                    <button
                        onClick={prevSlide}
                        disabled={currentSlide === 0}
                        className={clsx(
                            "flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                            currentSlide === 0
                                ? "text-gray-300 cursor-not-allowed"
                                : "text-gray-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-700"
                        )}
                    >
                        {isRtl ? <ChevronRight size={16} className="ml-1" /> : <ChevronLeft size={16} className="mr-1" />}
                        {t('back', 'Back')}
                    </button>

                    <button
                        onClick={nextSlide}
                        className="flex items-center px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 hover:shadow-lg transform active:scale-95 transition-all"
                    >
                        {currentSlide === slides.length - 1 ? (
                            t('get_started', 'Get Started')
                        ) : (
                            <>
                                {t('next', 'Next')}
                                {isRtl ? <ChevronLeft size={16} className="mr-1" /> : <ChevronRight size={16} className="ml-1" />}
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};
