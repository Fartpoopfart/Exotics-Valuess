'use client';
import Link from 'next/link';

export default function CalculatorPage() {
  return (
    <div style={{ backgroundColor: '#090d16', minHeight: '100vh', color: '#ffffff', fontFamily: 'sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px' }}>
      <h1 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '10px' }}>Trade Calculator</h1>
      <p style={{ color: '#8c95a5', fontSize: '16px', marginBottom: '30px' }}>Coming soon! This feature is currently under development.</p>
      <Link href="/" style={{ backgroundColor: '#5865f2', color: '#ffffff', padding: '10px 20px', borderRadius: '6px', textDecoration: 'none', fontWeight: '600', fontSize: '14px' }}>
        ← Back to Values
      </Link>
    </div>
  );
}