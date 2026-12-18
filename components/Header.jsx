import { ROLE } from '@/lib/format';
import { logoutAction } from '@/app/actions';

const Logo = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
    <rect x="2" y="9" width="15" height="12" rx="2" fill="#ff2e7e" />
    <path d="M17 12h6l4 5v4h-10z" fill="#e4f4f9" />
    <circle cx="8" cy="23" r="3" fill="#e4f4f9" /><circle cx="22" cy="23" r="3" fill="#e4f4f9" />
  </svg>
);

export default function Header({ user, sim }) {
  return (
    <header className="top">
      <a className="brand" href="/"><Logo />DealerTrack</a>
      {sim && <span className="sim">MODE SIMULASI – LINGKUNGAN LATIHAN</span>}
      <span className="sp" />
      {user ? (
        <>
          <div className="who"><b>{user.nama}</b><span>{ROLE[user.role]}{user.dealer_nama ? ' · ' + user.dealer_nama : ''}</span></div>
          <form action={logoutAction}><button className="tb" type="submit">Keluar</button></form>
        </>
      ) : sim ? (
        <a className="tb" href="/simulasi-otp">Panel Simulasi OTP</a>
      ) : null}
    </header>
  );
}
