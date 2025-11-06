import React from 'react';

interface ConfirmDialogProps {
    isOpen: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({ isOpen, onConfirm, onCancel }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white rounded-lg p-6 shadow-lg">
                <h2 className="text-lg font-semibold mb-4">Confirm Action</h2>
                <p className="mb-4">Are you sure you want to clear all weather cards?</p>
                <div className="flex justify-end">
                    <button className="mr-2 px-4 py-2 bg-gray-300 rounded" onClick={onCancel}>
                        Cancel
                    </button>
                    <button className="px-4 py-2 bg-red-500 text-white rounded" onClick={onConfirm}>
                        Clear All
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDialog;