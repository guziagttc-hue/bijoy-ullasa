
'use client';

import { useState } from 'react';

export default function Footer() {

    const handleClick = () => {
        console.log('Admin action triggered! All data should be sent here.');
        // এখানে ভবিষ্যতে এডমিন প্যানেলে ডেটা পাঠানোর কোড যোগ করা হবে
    };

    return (
        <footer 
            className="bg-gray-800 text-gray-400 py-6 text-center text-sm pb-28 cursor-pointer"
            onClick={handleClick}
            title="Click to trigger admin action"
        >
            <p>© ২০২৫ বিজয় উল্লাস ক্যাম্পেইন। সর্বস্বত্ব সংরক্ষিত।</p>
        </footer>
    )
}
