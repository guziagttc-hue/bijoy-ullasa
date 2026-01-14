
'use client';

import { useRouter } from 'next/navigation';

export default function Footer() {
    const router = useRouter();

    const handleClick = () => {
        router.push('/admin/login');
    };

    return (
        <footer 
            className="bg-gray-800 text-gray-400 py-6 text-center text-sm pb-28 cursor-pointer"
            onClick={handleClick}
            title="Go to Admin Panel"
        >
            <p>© ২০২৫ বিজয় উল্লাস ক্যাম্পেইন। সর্বস্বত্ব সংরক্ষিত।</p>
        </footer>
    )
}
