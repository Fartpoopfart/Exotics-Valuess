'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '../supabase';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const [items, setItems] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Form fields for creating / editing
  const [name, setName] = useState('');
  const [variant, setVariant] = useState('Normal');
  const [category, setCategory] = useState('Huges');
  const [value, setValue] = useState('');
  const [demand, setDemand] = useState('High');
  const [stability, setStability] = useState('Stable');
  const [tradeStatus, setTradeStatus] = useState('Normal');
  const [changeType, setChangeType] = useState('');
  const [changeText, setChangeText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [updated, setUpdated] = useState('today');

  // Check login state on mount
  useEffect(() => {
    const auth = sessionStorage.getItem('isAdminAuth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'k9X#m2P!qZ') {
      setIsAuthenticated(true);
      sessionStorage.setItem('isAdminAuth', 'true');
      setError(false);
    } else {
      setError(true);
    }
  };

  // Load items from Supabase on mount
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const { data, error } = await supabase.from('items').select('*');
    if (error) {
      console.error('Error fetching items:', error);
    } else if (data) {
      setItems(data);
    }
  };

  const handleAddOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !value) return;

    if (editingId !== null) {
      // Update existing item in Supabase
      const { error } = await supabase
        .from('items')
        .update({
          name,
          variant,
          category,
          value,
          demand,
          stability,
          tradeStatus,
          changeType,
          changeText,
          imageUrl,
          updated
        })
        .eq('id', editingId);

      if (error) {
        console.error('Error updating item:', error);
        return;
      }
      setEditingId(null);
    } else {
      // Create new item in Supabase
      const { error } = await supabase
        .from('items')
        .insert([{
          name,
          variant,
          category,
          value,
          demand,
          stability,
          tradeStatus,
          changeType,
          changeText,
          imageUrl,
          updated
        }]);

      if (error) {
        console.error('Error adding item:', error);
        return;
      }
    }

    // Reset Form
    setName('');
    setVariant('Normal');
    setCategory('Huges');
    setValue('');
    setDemand('High');
    setStability('Stable');
    setTradeStatus('Normal');
    setChangeType('');
    setChangeText('');
    setImageUrl('');
    setUpdated('today');

    // Refresh list from database
    fetchItems();
  };

  const handleEdit = (item: any) => {
    setEditingId(item.id);
    setName(item.name || '');
    setVariant(item.variant || 'Normal');
    setCategory(item.category || 'Huges');
    setValue(item.value || '');
    setDemand(item.demand || 'High');
    setStability(item.stability || 'Stable');
    setTradeStatus(item.tradeStatus || 'Normal');
    setChangeType(item.changeType || '');
    setChangeText(item.changeText || '');
    setImageUrl(item.imageUrl || '');
    setUpdated(item.updated || 'today');
  };

  const handleDelete = async (id: number) => {
    const { error } = await supabase.from('items').delete().eq('id', id);
    if (error) {
      console.error('Error deleting item:', error);
      return;
    }

    if (editingId === id) {
      setEditingId(null);
      setName('');
      setValue('');
    }

    fetchItems();
  };

  // If not logged in, show login prompt
  if (!isAuthenticated) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: '#070a10', color: '#ffffff', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px', padding: '30px', backgroundColor: '#0d1322', borderRadius: '12px', border: '1px solid #162038', width: '300px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '800', margin: '0 0 10px 0', textAlign: 'center' }}>Admin Login</h2>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #1a233a', backgroundColor: '#070a10', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
          />
          <button type="submit" style={{ padding: '10px', background: 'linear-gradient(135deg, #ff7700, #ffaa00)', color: '#000', fontWeight: '800', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' }}>
            Login
          </button>
          {error && <p style={{ color: '#ef4444', margin: '0', fontSize: '13px', textAlign: 'center' }}>Incorrect password</p>}
        </form>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#070a10', minHeight: '100vh', color: '#ffffff', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      
      {/* Navbar */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 40px', borderBottom: '1px solid #131b2e', backgroundColor: '#0b0f19' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ background: 'linear-gradient(135deg, #ff7700, #ffaa00)', color: '#000', fontWeight: '900', padding: '5px 10px', borderRadius: '6px', fontSize: '13px', letterSpacing: '1px', boxShadow: '0 2px 10px rgba(255,119,0,0.3)' }}>
            EXOTIC
          </div>
          <span style={{ fontSize: '14px', fontWeight: '800', letterSpacing: '1.5px', color: '#ffffff' }}>ADMIN PANEL</span>
        </div>
        <nav style={{ display: 'flex', gap: '25px', fontSize: '14px', fontWeight: '600' }}>
          <Link href="/" style={{ color: '#7a869a', textDecoration: 'none' }}>Back to Values</Link>
        </nav>
      </header>

      <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '900', marginBottom: '20px' }}>
          {editingId !== null ? 'Edit Item' : 'Add New Item'}
        </h1>

        {/* Form */}
        <form onSubmit={handleAddOrUpdate} style={{ backgroundColor: '#0d1322', border: '1px solid #162038', borderRadius: '12px', padding: '24px', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '20px', marginBottom: '50px' }}>
          
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#7a869a', marginBottom: '6px', fontWeight: '600' }}>Item Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Huge Pumpkin Cat" required style={{ width: '100%', padding: '10px', background: '#070a10', border: '1px solid #1a233a', borderRadius: '6px', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }} />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#7a869a', marginBottom: '6px', fontWeight: '600' }}>Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)} style={{ width: '100%', padding: '10px', background: '#070a10', border: '1px solid #1a233a', borderRadius: '6px', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}>
              <option value="Huges">Huges</option>
              <option value="Exclusives">Exclusives</option>
              <option value="Stat Pets">Stat Pets</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#7a869a', marginBottom: '6px', fontWeight: '600' }}>Variant</label>
            <select value={variant} onChange={e => setVariant(e.target.value)} style={{ width: '100%', padding: '10px', background: '#070a10', border: '1px solid #1a233a', borderRadius: '6px', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}>
              <option value="Normal">Normal</option>
              <option value="Golden">Golden</option>
              <option value="Rainbow">Rainbow</option>
              <option value="Shiny">Shiny</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#7a869a', marginBottom: '6px', fontWeight: '600' }}>Value (e.g. 55B)</label>
            <input type="text" value={value} onChange={e => setValue(e.target.value)} placeholder="e.g. 55B" required style={{ width: '100%', padding: '10px', background: '#070a10', border: '1px solid #1a233a', borderRadius: '6px', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }} />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#7a869a', marginBottom: '6px', fontWeight: '600' }}>Demand</label>
            <select value={demand} onChange={e => setDemand(e.target.value)} style={{ width: '100%', padding: '10px', background: '#070a10', border: '1px solid #1a233a', borderRadius: '6px', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}>
              <option value="Very High">Very High</option>
              <option value="High">High</option>
              <option value="Normal">Normal</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#7a869a', marginBottom: '6px', fontWeight: '600' }}>Stability</label>
            <select value={stability} onChange={e => setStability(e.target.value)} style={{ width: '100%', padding: '10px', background: '#070a10', border: '1px solid #1a233a', borderRadius: '6px', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}>
              <option value="Stable">Stable</option>
              <option value="Rising">Rising</option>
              <option value="Falling">Falling</option>
              <option value="Fluctuating">Fluctuating</option>
              <option value="Unstable">Unstable</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#7a869a', marginBottom: '6px', fontWeight: '600' }}>Trade Status</label>
            <select value={tradeStatus} onChange={e => setTradeStatus(e.target.value)} style={{ width: '100%', padding: '10px', background: '#070a10', border: '1px solid #1a233a', borderRadius: '6px', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}>
              <option value="Normal">Normal</option>
              <option value="Overpaid For">Overpaid For</option>
              <option value="Underpaid For">Underpaid For</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#7a869a', marginBottom: '6px', fontWeight: '600' }}>Change Type (Optional)</label>
            <select value={changeType} onChange={e => setChangeType(e.target.value)} style={{ width: '100%', padding: '10px', background: '#070a10', border: '1px solid #1a233a', borderRadius: '6px', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}>
              <option value="">None</option>
              <option value="rise">Rise (▲)</option>
              <option value="drop">Drop (▼)</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#7a869a', marginBottom: '6px', fontWeight: '600' }}>Change Text (e.g. +5B)</label>
            <input type="text" value={changeText} onChange={e => setChangeText(e.target.value)} placeholder="e.g. +5B" style={{ width: '100%', padding: '10px', background: '#070a10', border: '1px solid #1a233a', borderRadius: '6px', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }} />
          </div>

          <div style={{ gridColumn: 'span 2' }}>
            <label style={{ display: 'block', fontSize: '12px', color: '#7a869a', marginBottom: '6px', fontWeight: '600' }}>Image URL</label>
            <input type="text" value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="https://..." style={{ width: '100%', padding: '10px', background: '#070a10', border: '1px solid #1a233a', borderRadius: '6px', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }} />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#7a869a', marginBottom: '6px', fontWeight: '600' }}>Last Updated Text</label>
            <input type="text" value={updated} onChange={e => setUpdated(e.target.value)} placeholder="e.g. 2h ago" style={{ width: '100%', padding: '10px', background: '#070a10', border: '1px solid #1a233a', borderRadius: '6px', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }} />
          </div>

          <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button type="submit" style={{ padding: '12px 24px', background: 'linear-gradient(135deg, #ff7700, #ffaa00)', color: '#000', fontWeight: '800', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}>
              {editingId !== null ? 'Save Changes' : 'Add Item'}
            </button>
            {editingId !== null && (
              <button type="button" onClick={() => { setEditingId(null); setName(''); setValue(''); }} style={{ padding: '12px 24px', background: '#162038', color: '#fff', fontWeight: '800', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '15px' }}>Existing Items ({items.length})</h2>

        {/* List of Existing Items */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '20px' }}>
          {items.map(item => (
            <div key={item.id} style={{ backgroundColor: '#0d1322', border: '2px solid #ff7700', borderRadius: '10px', padding: '14px', display: 'flex', flexDirection: 'column', boxSizing: 'border-box' }}>
              <div style={{ height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' }}>
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.name} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                ) : (
                  <span style={{ color: '#7a869a', fontSize: '11px' }}>No Image</span>
                )}
              </div>
              <h3 style={{ fontSize: '13px', fontWeight: '800', margin: '0 0 8px 0', textAlign: 'center' }}>{item.name}</h3>
              <p style={{ fontSize: '12px', color: '#7a869a', margin: '0 0 12px 0', textAlign: 'center' }}>Value: <strong style={{ color: '#fff' }}>{item.value}</strong> | {item.variant}</p>
              
              <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                <button onClick={() => handleEdit(item)} style={{ flex: 1, padding: '8px', background: '#ff7700', color: '#000', fontWeight: '800', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}>
                  Edit
                </button>
                <button onClick={() => handleDelete(item.id)} style={{ flex: 1, padding: '8px', background: '#ef4444', color: '#fff', fontWeight: '800', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}