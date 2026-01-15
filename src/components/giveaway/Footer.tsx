
'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Footer() {
    const router = useRouter();
    const [clickCount, setClickCount] = useState(0);

    useEffect(() => {
        if (clickCount >= 5) {
            router.push('/admin/login');
            setClickCount(0); // Reset after navigation
        }
    }, [clickCount, router]);

    const handleClick = () => {
        setClickCount(prevCount => prevCount + 1);
    };

    return (
        <footer 
            className="bg-gray-800 text-gray-400 py-6 text-center text-sm pb-28 cursor-pointer"
            onClick={handleClick}
            title="Go to Admin Panel"
        >
            <p>© 2025 Valentine's Campaign. All rights reserved.</p>
        </footer>
    )
}
