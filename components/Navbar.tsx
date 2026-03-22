import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="fixed w-full z-50 top-0 left-0 border-b border-sentinel/30 bg-dark/60 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Spacer for Flex Alignment */}
                    <div className="w-[150px] hidden md:block"></div>

                    {/* Brand Identity */}
                    <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sentinel to-emerald shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center justify-center">
                            <span className="text-white font-bold text-xl tracking-wider">O</span>
                        </div>
                        <Link href="/" className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 tracking-widest uppercase">
                            OUMAI
                        </Link>
                    </div>

                    {/* Connect/System Status */}
                    <div>
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald/10 border border-emerald/30 text-emerald text-xs font-semibold uppercase tracking-widest shadow-[0_0_15px_rgba(16,185,129,0.2)]" title="Connected to AWS & Firebase Backends">
                            <span className="w-2 h-2 rounded-full bg-emerald animate-pulse"></span>
                            System Online
                        </span>
                    </div>

                </div>
            </div>
        </nav>
    );
}
