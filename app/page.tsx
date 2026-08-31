'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from './supabase';

export default function Home() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [allItems, setAllItems] = useState<any[]>([]);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20; // 5 columns * 4 rows

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const { data, error } = await supabase.from('items').select('*');
    if (error) {
      console.error('Error fetching items:', error);
    } else if (data) {
      setAllItems(data);
    }
  };

  // Reset to page 1 whenever search or category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedCategory]);

  const filteredItems = allItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || (item.variant && item.variant.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate pagination slice
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);

  // Color mapping functions
  const getStabilityColor = (stability: string) => {
    switch (stability) {
      case 'Stable': return '#ffffff';
      case 'Rising': return '#10b981';
      case 'Falling': return '#ef4444';
      case 'Fluctuating': return '#a855f7';
      case 'Unstable': return '#eab308';
      default: return '#3b82f6';
    }
  };

  const getTradeStatusColor = (tradeStatus: string) => {
    switch (tradeStatus) {
      case 'Overpaid For': return '#10b981';
      case 'Underpaid For': return '#ef4444';
      default: return '#7a869a';
    }
  };

  const getVariantColor = (variant: string) => {
    switch (variant) {
      case 'Golden': return '#fde047'; // Light yellow / gold
      case 'Normal': return '#ffffff';
      default: return undefined;
    }
  };

  return (
    <div style={{ backgroundColor: '#070a10', minHeight: '100vh', color: '#ffffff', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      
      <div>
        <style jsx global>{`
          @keyframes rgbCycleText {
            0% { color: #ff0000; }
            20% { color: #ff8800; }
            40% { color: #ffff00; }
            60% { color: #00ff00; }
            80% { color: #00ffff; }
            100% { color: #ff00ff; }
          }
          @keyframes subtleRainbowGlow {
            0% { filter: drop-shadow(0 0 4px rgba(255, 0, 0, 0.5)) drop-shadow(0 0 10px rgba(255, 0, 0, 0.2)); }
            20% { filter: drop-shadow(0 0 4px rgba(255, 136, 0, 0.5)) drop-shadow(0 0 10px rgba(255, 136, 0, 0.2)); }
            40% { filter: drop-shadow(0 0 4px rgba(255, 255, 0, 0.5)) drop-shadow(0 0 10px rgba(255, 255, 0, 0.2)); }
            60% { filter: drop-shadow(0 0 4px rgba(0, 255, 0, 0.5)) drop-shadow(0 0 10px rgba(0, 255, 0, 0.2)); }
            80% { filter: drop-shadow(0 0 4px rgba(0, 255, 255, 0.5)) drop-shadow(0 0 10px rgba(0, 255, 255, 0.2)); }
            100% { filter: drop-shadow(0 0 4px rgba(255, 0, 255, 0.5)) drop-shadow(0 0 10px rgba(255, 0, 255, 0.2)); }
          }
          .rgb-text {
            animation: rgbCycleText 4s linear infinite;
          }
          .rainbow-pet-subtle {
            animation: subtleRainbowGlow 4s linear infinite;
          }
        `}</style>

        {/* Navbar */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 40px', borderBottom: '1px solid #131b2e', backgroundColor: '#0b0f19' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ background: 'linear-gradient(135deg, #ff7700, #ffaa00)', color: '#000', fontWeight: '900', padding: '5px 10px', borderRadius: '6px', fontSize: '13px', letterSpacing: '1px', boxShadow: '0 2px 10px rgba(255,119,0,0.3)' }}>
              EXOTIC
            </div>
            <span style={{ fontSize: '14px', fontWeight: '800', letterSpacing: '1.5px', color: '#ffffff' }}>VALUES</span>
          </div>
          <nav style={{ display: 'flex', gap: '25px', fontSize: '14px', fontWeight: '600' }}>
            <Link href="/" style={{ color: '#ffffff', textDecoration: 'none' }}>Values</Link>
            <Link href="/calculator" style={{ color: '#7a869a', textDecoration: 'none' }}>Trade Calculator</Link>
            <Link href="/hub" style={{ color: '#7a869a', textDecoration: 'none' }}>Trade Hub</Link>
          </nav>
        </header>

        {/* Hero Section */}
        <div style={{ textAlign: 'center', padding: '35px 20px 20px 20px' }}>
          <div style={{ display: 'inline-block', marginBottom: '20px' }}>
            <span style={{ fontSize: '38px', fontWeight: '900', letterSpacing: '1.5px', background: 'linear-gradient(90deg, #ff7700, #ffbb00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              EXOTIC
            </span>
            <span style={{ fontSize: '38px', fontWeight: '300', letterSpacing: '1.5px', color: '#ffffff', marginLeft: '10px' }}>
              VALUES
            </span>
          </div>
          
          {/* Search Bar */}
          <div style={{ maxWidth: '520px', margin: '0 auto 20px auto' }}>
            <input
              type="text"
              placeholder="Search for an item..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: '100%', padding: '12px 18px', background: '#0d1322', border: '1px solid #1a233a', borderRadius: '8px', color: '#ffffff', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>

          {/* Category Filters */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '35px' }}>
            {['All', 'Huges', 'Exclusives', 'Stat Pets'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '7px 16px',
                  borderRadius: '6px',
                  border: 'none',
                  fontWeight: '600',
                  fontSize: '13px',
                  cursor: 'pointer',
                  background: selectedCategory === cat ? '#ff7700' : '#0d1322',
                  color: selectedCategory === cat ? '#000000' : '#7a869a',
                  transition: 'all 0.2s'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid of Items */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', alignItems: 'start', gap: '55px', maxWidth: '2100px', margin: '0 auto', padding: '0 40px' }}>
          {currentItems.length > 0 ? (
            currentItems.map((item) => {
              const tradeStatus = item.tradeStatus || 'Normal';
              const hasActiveStatus = tradeStatus !== 'Normal';

              return (
                <div key={item.id} style={{ backgroundColor: '#0d1322', border: '1px solid #162038', borderRadius: '12px', padding: '18px', display: 'flex', flexDirection: 'column', boxSizing: 'border-box' }}>
                  <span style={{ color: '#7a869a', fontSize: '10px', marginBottom: '10px' }}>Last updated: {item.updated || 'today'}</span>
                  
                  {/* Image Container */}
                  <div style={{ height: '110px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px', overflow: 'hidden' }}>
                    {item.imageUrl && !failedImages[item.id] ? (
                      <img 
                        src={item.imageUrl} 
                        alt={item.name} 
                        className={item.variant === 'Rainbow' ? 'rainbow-pet-subtle' : ''}
                        style={{ width: '90%', height: '90%', objectFit: 'contain' }}
                        onError={() => setFailedImages(prev => ({ ...prev, [item.id]: true }))}
                      />
                    ) : (
                      <span style={{ color: '#7a869a', fontSize: '11px', fontWeight: '600' }}>[Item Image]</span>
                    )}
                  </div>

                  <h3 style={{ fontSize: '13px', fontWeight: '800', margin: '0 0 14px 0', textAlign: 'center', minHeight: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: '0.5px' }}>{item.name}</h3>
                  
                  {/* Value Row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px', marginBottom: '8px', borderBottom: '1px solid #131b2e', paddingBottom: '7px' }}>
                    <span style={{ color: '#7a869a', fontWeight: '500', fontSize: '13px' }}>Value</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      {item.changeType && item.changeType !== '' && (
                        <span style={{ fontSize: '11px', fontWeight: '700', color: item.changeType === 'drop' ? '#ef4444' : '#10b981' }}>
                          {item.changeType === 'drop' ? '▼' : '▲'} {item.changeText}
                        </span>
                      )}
                      <span style={{ fontWeight: '900', fontSize: '16px', color: '#ffffff' }}>{item.value}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px', borderBottom: '1px solid #131b2e', paddingBottom: '7px' }}>
                    <span style={{ color: '#7a869a', fontWeight: '500' }}>Demand</span>
                    <span style={{ fontWeight: '900' }}>{item.demand}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px', borderBottom: '1px solid #131b2e', paddingBottom: '7px' }}>
                    <span style={{ color: '#7a869a', fontWeight: '500' }}>Variant</span>
                    <span className={item.variant === 'Rainbow' ? 'rgb-text' : ''} style={{ fontWeight: '900', color: getVariantColor(item.variant) }}>
                      {item.variant}
                    </span>
                  </div>

                  {/* Stability Row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px', borderBottom: '1px solid #131b2e', paddingBottom: '7px' }}>
                    <span style={{ color: '#7a869a', fontWeight: '500' }}>Stability</span>
                    <span style={{ fontWeight: '900', color: getStabilityColor(item.stability) }}>
                      {item.stability}
                    </span>
                  </div>

                  {/* Status Row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', minHeight: '20px', alignItems: 'center' }}>
                    <span style={{ color: '#7a869a', fontWeight: '500' }}>Status</span>
                    <span style={{ fontWeight: '900', color: getTradeStatusColor(tradeStatus) }}>
                      {hasActiveStatus ? tradeStatus : 'Normal'}
                    </span>
                  </div>
                </div>
              );
            })
          ) : (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#7a869a', padding: '40px' }}>No items found. Add items from your admin dashboard!</div>
          )}
        </div>
      </div>

      {/* Pagination Bar at the Bottom */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', padding: '35px 0' }}>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
            <button
              key={pageNumber}
              onClick={() => setCurrentPage(pageNumber)}
              style={{
                minWidth: '38px',
                height: '38px',
                padding: '0 10px',
                borderRadius: '8px',
                border: currentPage === pageNumber ? 'none' : '1px solid #162038',
                background: currentPage === pageNumber ? 'linear-gradient(135deg, #00f2fe, #4facfe)' : '#0d1322',
                color: currentPage === pageNumber ? '#000000' : '#ffffff',
                fontWeight: '800',
                fontSize: '14px',
                cursor: 'pointer',
                boxShadow: currentPage === pageNumber ? '0 0 12px rgba(79, 172, 254, 0.4)' : 'none'
              }}
            >
              {pageNumber}
            </button>
          ))}

          {currentPage < totalPages && (
            <button
              onClick={() => setCurrentPage(prev => prev + 1)}
              style={{
                height: '38px',
                padding: '0 16px',
                borderRadius: '8px',
                border: '1px solid #162038',
                background: '#0d1322',
                color: '#ffffff',
                fontWeight: '800',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              Next
            </button>
          )}
        </div>
      )}

    </div>
  );
}