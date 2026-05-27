import React from 'react';
import { Head } from '@inertiajs/react';

export default function Index({ licenses }) {
    return (
        <div className="p-6">
            <Head title="免許一覧" />
            <h1 className="text-2xl font-bold mb-6">免許・資格一覧</h1>
            
            {Object.entries(licenses).map(([category, subGroups]) => (
                <div key={category} className="mb-8 border rounded p-4 shadow-sm">
                    <h2 className="text-xl font-bold bg-gray-100 p-2 mb-4">{category}</h2>
                    
                    {Object.entries(subGroups).map(([subCategory, items]) => (
                        <div key={subCategory} className="ml-4 mb-4">
                            <h3 className="font-semibold text-blue-800 border-b mb-2">{subCategory}</h3>
                            <ul className="list-disc ml-6 space-y-1">
                                {items.map(item => (
                                    <li key={item.id}>{item.name}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
}