import { NavLink } from 'react-router-dom';

const navItems = [
    { to: '/', label: 'Lab' },
    { to: '/gallery', label: 'Vault' },
];

export default function AppShell({ children }) {
    return (
        <div className="app-shell pb-10 text-slate-900">
            <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 pt-6 sm:px-6 lg:px-8">
                <NavLink to="/" className="glass-panel flex items-center gap-4 rounded-[28px] px-5 py-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-lg font-bold text-white shadow-lg shadow-cyan-200/60">
                        MR
                    </div>
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">Meme Riot</p>
                        <p className="display-title text-3xl leading-none text-slate-950">Studio</p>
                    </div>
                </NavLink>

                <nav className="glass-panel flex items-center gap-2 rounded-full px-2 py-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                                [
                                    'rounded-full px-4 py-2 text-sm font-semibold transition duration-200',
                                    isActive
                                        ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/15'
                                        : 'text-slate-600 hover:bg-white/80 hover:text-slate-950',
                                ].join(' ')
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>
            </header>

            <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">{children}</main>
        </div>
    );
}