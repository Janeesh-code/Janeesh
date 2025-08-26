import React, { useState, useRef, useEffect } from 'react';

interface AddVmButtonProps {
    onAddWindows12: () => void;
}

const AddVmButton: React.FC<AddVmButtonProps> = ({ onAddWindows12 }) => {
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const handleAddVm = () => {
        onAddWindows12();
        setIsOpen(false);
    };

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [wrapperRef]);


    return (
        <div className="relative w-full mb-4" ref={wrapperRef}>
            <button
                onClick={toggleMenu}
                className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center"
            >
                ADD VM
                <svg className={`w-5 h-5 ml-2 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </button>

            {isOpen && (
                <div className="absolute top-full mt-1 left-0 w-full bg-white rounded-md shadow-lg py-1 z-10 border border-gray-200">
                    <button
                        onClick={handleAddVm}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-800 hover:bg-blue-100"
                    >
                        ADD WINDOWS 12
                    </button>
                    <button
                        disabled
                        title="Coming soon"
                        className="block w-full text-left px-4 py-2 text-sm text-gray-400 cursor-not-allowed"
                    >
                        ADD WINDOWS 11
                    </button>
                    <button
                        disabled
                        title="Coming soon"
                        className="block w-full text-left px-4 py-2 text-sm text-gray-400 cursor-not-allowed"
                    >
                        ADD WINDOWS 10
                    </button>
                </div>
            )}
        </div>
    );
};

export default AddVmButton;
