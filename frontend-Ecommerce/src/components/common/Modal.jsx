import React from 'react';

const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] overflow-y-auto">
            {/* Backdrop */}
            <div 
                className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity" 
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
                <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg border border-gray-100 animate-in fade-in zoom-in duration-300">
                    <div className="bg-white p-6 pb-4">
                        <div className="flex items-center justify-between mb-4 border-b pb-4">
                            <h3 className="text-xl font-bold text-gray-900 leading-6">
                                {title}
                            </h3>
                            <button
                                onClick={onClose}
                                className="rounded-full p-1 text-gray-400 hover:text-gray-500 hover:bg-gray-100 transition-all outline-none"
                            >
                                <span className="text-2xl leading-none">×</span>
                            </button>
                        </div>
                        <div className="mt-2">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Modal;
