import React, { useState, useEffect, useMemo } from 'react';
import { Plus, ChevronDown, ChevronUp, Trash2, Clock, Calendar, RefreshCw, MapPin } from 'lucide-react';

const STATUS_OPTIONS = ['Not Started', 'In Progress', 'Done'];
const PRIORITY_OPTIONS = ['Urgent', 'High', 'Medium', 'Low'];
const PROJECT_TABS = ['Tasks', 'Budget', 'Vendors', 'Selections'];

const TRADE_COLORS = {
  'Framing': '#C1440E', 'Foundation': '#8B5E83', 'Plumbing': '#3B6E8F',
  'Electrical': '#C9A227', 'HVAC': '#5E7C5C', 'Insulation': '#A65D57',
  'Drywall': '#6B6258', 'Tile': '#3D5A40', 'Flooring': '#B07D3F',
  'Carpentry': '#C1440E', 'Painting': '#8B9A8B', 'Cabinets': '#4A6B7C',
  'Masonry': '#5C4A3A', 'Landscaping': '#3D5A40', 'Roofing': '#1A1A1A',
  'Siding': '#6B4C3B', 'Cleanup': '#A39B8E', 'Inspection': '#C9A227',
  'Punch List': '#C1440E',
};
function getTradeColor(note) {
  if (!note) return '#D8CFC0';
  for (const [trade, color] of Object.entries(TRADE_COLORS)) {
    if (note.toLowerCase().includes(trade.toLowerCase())) return color;
  }
  return '#3B6E8F';
}

function fmtMoney(n) {
  return (Number(n) || 0).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

const STATUS_STYLES = {
  'Not Started': { bg: '#EDE7DC', text: '#6B6258', border: '#D8CFC0' },
  'In Progress': { bg: '#E3EBE4', text: '#3D5A40', border: '#B9CCBB' },
  'Done':        { bg: '#3D5A40', text: '#F5F1E8', border: '#3D5A40' },
};

const PRIORITY_COLORS = { Urgent: '#FF0000', High: '#C1440E', Medium: '#C9A227', Low: '#8B9A8B' };

const PROJECTS = [
  {
    id: 'lewisbay', name: '23 Lewis Bay Road', location: 'West Yarmouth',
    tasks: [
      { id: 'lb1', text: 'Apply for building permit', status: 'Not Started', priority: 'High', due: '' },
    ],
    budget: [
      { id: 'b1',  description: 'Engineering',                      estimated: 1500,   actual: '' },
      { id: 'b2',  description: 'Plan Copies',                      estimated: 650,    actual: '' },
      { id: 'b3',  description: 'Permit Fee',                       estimated: 2500,   actual: '' },
      { id: 'b4',  description: 'Home Energy Raters',               estimated: 1800,   actual: '' },
      { id: 'b5',  description: 'Utilities',                        estimated: 0,      actual: '' },
      { id: 'b6',  description: 'Facilities (Porta Potty)',          estimated: 2400,   actual: '' },
      { id: 'b7',  description: 'Disposal / Dumpster',              estimated: 8250,   actual: '' },
      { id: 'b8',  description: 'Temp Electrical Service',          estimated: 1600,   actual: '' },
      { id: 'b9',  description: 'Cleaning',                         estimated: 3000,   actual: '' },
      { id: 'b10', description: 'Protection',                       estimated: 3000,   actual: '' },
      { id: 'b11', description: 'Maintenance (HVAC filters)',        estimated: 500,    actual: '' },
      { id: 'b12', description: 'Excavation',                       estimated: 30000,  actual: '' },
      { id: 'b13', description: 'Foundation',                       estimated: 32000,  actual: '' },
      { id: 'b14', description: 'Slab',                             estimated: 7000,   actual: '' },
      { id: 'b15', description: 'Frame Materials',                  estimated: 86000,  actual: '' },
      { id: 'b16', description: 'Frame Labor',                      estimated: 105000, actual: '' },
      { id: 'b17', description: 'Windows & Doors (Allowance)',       estimated: 38315,  actual: '' },
      { id: 'b18', description: 'Gutters',                          estimated: 4500,   actual: '' },
      { id: 'b19', description: 'HVAC',                             estimated: 50000,  actual: '' },
      { id: 'b20', description: 'Plumbing Labor',                   estimated: 26000,  actual: '' },
      { id: 'b21', description: 'Plumbing Materials (Allowance)',    estimated: 3900,   actual: '' },
      { id: 'b22', description: 'Appliances (Allowance)',            estimated: 15000,  actual: '' },
      { id: 'b23', description: 'Electrical',                       estimated: 40000,  actual: '' },
      { id: 'b24', description: 'Electrical Materials (Lighting)',   estimated: 0,      actual: '' },
      { id: 'b25', description: 'Ventilation',                      estimated: 1500,   actual: '' },
      { id: 'b26', description: 'Hood Vent',                        estimated: 850,    actual: '' },
      { id: 'b27', description: 'Insulation',                       estimated: 30000,  actual: '' },
      { id: 'b28', description: 'Blueboard / Plaster',              estimated: 23000,  actual: '' },
      { id: 'b29', description: 'Floor Materials (Allowance)',       estimated: 14400,  actual: '' },
      { id: 'b30', description: 'Floor Labor',                      estimated: 8100,   actual: '' },
      { id: 'b31', description: 'Interior Trim Materials',          estimated: 18500,  actual: '' },
      { id: 'b32', description: 'Interior Trim Labor',              estimated: 22500,  actual: '' },
      { id: 'b33', description: 'Tile Materials (Allowance)',        estimated: 2500,   actual: '' },
      { id: 'b34', description: 'Tile Labor',                       estimated: 8500,   actual: '' },
      { id: 'b35', description: 'Cabinets',                         estimated: 24000,  actual: '' },
      { id: 'b36', description: 'Countertops (Allowance)',           estimated: 8050,   actual: '' },
      { id: 'b37', description: 'Interior Paint',                   estimated: 32000,  actual: '' },
      { id: 'b38', description: 'Exterior Paint (Front Door)',       estimated: 1200,   actual: '' },
      { id: 'b39', description: 'Masonry (Allowance)',               estimated: 35000,  actual: '' },
      { id: 'b40', description: 'Hardware',                         estimated: 1500,   actual: '' },
      { id: 'b41', description: 'Mirrors / Bath Essentials',        estimated: 0,      actual: '' },
      { id: 'b42', description: 'Miscellaneous Work',               estimated: 0,      actual: '' },
      { id: 'b43', description: 'Fireplace Installation (Allowance)',estimated: 4500,   actual: '' },
      { id: 'b44', description: 'Solar',                            estimated: 0,      actual: '' },
      { id: 'b45', description: 'Mantel',                           estimated: 4500,   actual: '' },
      { id: 'b46', description: 'Cupola (Allowance)',               estimated: 2200,   actual: '' },
      { id: 'b47', description: 'Metal Fabrication (Bay Window Roof)',estimated: 3500,  actual: '' },
      { id: 'b48', description: 'Services / Project Management',    estimated: 100000, actual: '' },
    ],
    changeOrders: [],
    vendors: [], selections: [],
  },
  {
    id: 'pondview', name: '60 Pondview Ave', location: 'Chatham',
    budget: [], changeOrders: [], vendors: [], selections: [],
    tasks: [
      { id: 'p1',  text: 'Pour concrete slab - basement', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'p2',  text: 'Pour concrete slab - hot tub', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'p3',  text: 'Pour concrete slab - front porch', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'p4',  text: 'Finish sidewall', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'p5',  text: 'Schedule HVAC condenser mounting', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'p6',  text: 'File gas application', status: 'Not Started', priority: 'High', due: '' },
      { id: 'p7',  text: 'File electrical application', status: 'Not Started', priority: 'High', due: '' },
      { id: 'p8',  text: 'Start masonry work', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'p9',  text: 'Review selections - plumbing, flooring, tile', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'p10', text: 'Schedule frame inspection', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'p11', text: 'Reach out for energy inspection', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'p12', text: 'Order staircase', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'p13', text: 'Order doorknobs/hardware', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'p14', text: 'Install exterior doors', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'p15', text: 'Order slider encasement hardware', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'p16', text: 'Confirm mantle and tile selection', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'p17', text: 'Schedule fireplace guy', status: 'Not Started', priority: 'High', due: 'ASAP' },
      { id: 'p18', text: 'Remove dumpster', status: 'Not Started', priority: 'High', due: 'ASAP' },
    ],
  },
  {
    id: 'powers',
    budget: [], changeOrders: [], vendors: [], selections: [], name: '50 Powers Lane', location: 'West Yarmouth',
    tasks: [
      { id: 'pl1', text: 'Landscapers starting', status: 'Not Started', priority: 'Medium', due: '2026-06-17' },
      { id: 'pl2', text: 'Call to remove dumpster', status: 'Not Started', priority: 'High', due: '' },
      { id: 'pl3', text: 'Water service being completed this week', status: 'Not Started', priority: 'Medium', due: '' },
    ],
  },
  {
    id: 'willow',
    budget: [], changeOrders: [], vendors: [], selections: [], name: '738 Willow Street', location: '',
    tasks: [
      { id: 'w1', text: 'Start decking', status: 'Not Started', priority: 'High', due: '2026-06-16' },
      { id: 'w2', text: 'Start tile', status: 'Not Started', priority: 'High', due: '2026-06-17' },
      { id: 'w3', text: 'Confirm electrical service complete', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'w4', text: 'Build block for electrical meter', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'w5', text: 'Review and bill for extras', status: 'Not Started', priority: 'High', due: 'ASAP' },
      { id: 'w6', text: 'Mount sink (once it arrives)', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'w7', text: 'Order metal brackets - powder room sink', status: 'Not Started', priority: 'Medium', due: '' },
    ],
  },
  {
    id: 'hudson',
    budget: [], changeOrders: [], vendors: [], selections: [], name: '7 Hudson Lane', location: 'Harwich',
    tasks: [
      { id: 'h1',  text: 'Appliances', status: 'In Progress', priority: 'Medium', due: '' },
      { id: 'h2',  text: 'Closet shelving', status: 'In Progress', priority: 'Medium', due: '' },
      { id: 'h3',  text: 'Fireplace built-ins', status: 'In Progress', priority: 'Medium', due: '' },
      { id: 'h4',  text: 'Tile fireplace mantle', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'h5',  text: 'Add cable line for fireplace', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'h6',  text: 'Tile fireplace', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'h7',  text: 'Install countertop backsplash - kitchen', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'h8',  text: 'Electrician on-site to finish remaining work', status: 'Not Started', priority: 'High', due: '2026-06-19' },
      { id: 'h9',  text: 'Schedule smoke/CO detector completion', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'h10', text: 'Schedule flooring completion', status: 'Not Started', priority: 'Medium', due: '' },
      { id: 'h11', text: 'Meet client at 87 Massachusetts Ave', status: 'Not Started', priority: 'High', due: '2026-06-19' },
    ],
  },
  {
    id: 'sachem',
    budget: [], changeOrders: [], vendors: [], selections: [], name: '71 Sachem Drive', location: 'Centerville',
    tasks: [
      { id: 's1', text: 'Overall project timeline', status: 'Not Started', priority: 'Medium', due: '2026-07-31' },
    ],
  },
];

function uid() { return Math.random().toString(36).slice(2, 9); }

function fmtDate(d) {
  if (!d) return '';
  if (d === 'ASAP') return 'ASAP';
  const date = new Date(d + 'T00:00:00');
  if (isNaN(date.getTime())) return d;
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function isOverdue(due) {
  if (!due || due === 'ASAP') return false;
  const d = new Date(due + 'T00:00:00');
  const today = new Date(); today.setHours(0,0,0,0);
  return d < today;
}

function coiStatus(d) {
  if (!d) return null;
  const date = new Date(d + 'T00:00:00');
  const today = new Date(); today.setHours(0,0,0,0);
  const diff = Math.round((date - today) / 86400000);
  if (diff < 0) return 'expired';
  if (diff <= 30) return 'soon';
  return 'ok';
}
const COI_STYLES = {
  expired: { bg: '#FBE3DD', text: '#C1440E', border: '#E8B5A4', label: 'Expired' },
  soon:    { bg: '#FBF1DD', text: '#B07D3F', border: '#EAD9AE', label: 'Expiring Soon' },
  ok:      { bg: '#E3EBE4', text: '#3D5A40', border: '#B9CCBB', label: 'Current' },
};

function SelectionsTab({ project, onAdd, onUpdate, onDelete }) {
  const items = project.selections || [];
  const iStyle = { width: '100%', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, padding: '5px 7px', border: '1px solid #E5DDD0', borderRadius: 2, background: '#fff' };
  const STATUS = ['Needed', 'Selected', 'Ordered', 'Done'];
  const STATUS_STYLES = {
    Needed:   { bg: '#EDE7DC', text: '#6B6258',  border: '#D8CFC0' },
    Selected: { bg: '#FBF1DD', text: '#B07D3F',  border: '#EAD9AE' },
    Ordered:  { bg: '#E3EBE4', text: '#3D5A40',  border: '#B9CCBB' },
    Done:     { bg: '#3D5A40', text: '#F5F1E8',  border: '#3D5A40' },
  };
  return (
    <div style={{ padding: 10 }}>
      {items.length === 0 && <div style={{ fontSize: 12, color: '#6B6258', fontStyle: 'italic', marginBottom: 8 }}>No selections yet — add below.</div>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map(s => {
          const ss = STATUS_STYLES[s.status] || STATUS_STYLES.Needed;
          const isOverdueDeadline = s.deadline && new Date(s.deadline + 'T00:00:00') < new Date() && s.status !== 'Done';
          return (
            <div key={s.id} style={{ border: '1px solid #E5DDD0', borderRadius: 2, padding: '8px 10px', background: s.status === 'Done' ? '#FAF8F4' : '#fff' }}>

              {/* Editable label + delete */}
              <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                <input
                  style={{ ...iStyle, fontWeight: 700, fontSize: 12 }}
                  value={s.label || ''}
                  placeholder="Item name (e.g. Roof Color, Flooring)"
                  onChange={e => onUpdate(s.id, { label: e.target.value })}
                />
                <button onClick={() => onDelete(s.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#C1B8A6', flexShrink: 0 }}><Trash2 size={12} /></button>
              </div>

              {/* Notes */}
              <input
                style={{ ...iStyle, marginBottom: 6, fontStyle: s.notes ? 'normal' : 'italic' }}
                value={s.notes || ''}
                placeholder="Selection made / notes..."
                onChange={e => onUpdate(s.id, { notes: e.target.value })}
              />

              {/* Deadline */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <label style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', color: '#A39B8E', whiteSpace: 'nowrap' }}>Selection Deadline</label>
                <input
                  type="date"
                  value={s.deadline || ''}
                  onChange={e => onUpdate(s.id, { deadline: e.target.value })}
                  style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, padding: '3px 6px', border: '1px solid #E5DDD0', borderRadius: 2, color: isOverdueDeadline ? '#C1440E' : '#1A1A1A' }}
                />
                {isOverdueDeadline && <span style={{ fontSize: 9, fontWeight: 700, color: '#C1440E' }}>PAST DUE</span>}
              </div>

              {/* Ordered checkbox + date */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 5, cursor: 'pointer', fontSize: 11, fontWeight: 700, color: s.ordered ? '#3D5A40' : '#6B6258' }}>
                  <input
                    type="checkbox"
                    checked={!!s.ordered}
                    onChange={e => onUpdate(s.id, { ordered: e.target.checked, orderedDate: e.target.checked ? (s.orderedDate || new Date().toISOString().slice(0,10)) : '', status: e.target.checked ? 'Ordered' : s.status })}
                    style={{ width: 13, height: 13, accentColor: '#3D5A40', cursor: 'pointer' }}
                  />
                  Ordered
                </label>
                {s.ordered && (
                  <input
                    type="date"
                    value={s.orderedDate || ''}
                    onChange={e => onUpdate(s.id, { orderedDate: e.target.value })}
                    style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, padding: '3px 6px', border: '1px solid #B9CCBB', borderRadius: 2, background: '#E3EBE4', color: '#3D5A40' }}
                  />
                )}
              </div>

              {/* Status + Cost */}
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <select value={s.status} onChange={e => onUpdate(s.id, { status: e.target.value })} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, textTransform: 'uppercase', padding: '4px 6px', borderRadius: 2, border: `1px solid ${ss.border}`, background: ss.bg, color: ss.text, flex: 1 }}>
                  {STATUS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                <input type="number" value={s.cost || ''} placeholder="Cost" onChange={e => onUpdate(s.id, { cost: e.target.value })} style={{ ...iStyle, width: 90 }} />
              </div>
            </div>
          );
        })}
      </div>
      <button onClick={() => onAdd({ label: '', notes: '', status: 'Needed', cost: '', deadline: '', ordered: false, orderedDate: '' })} style={{ width: '100%', marginTop: 8, padding: '7px', border: '1.5px dashed #C1B8A6', borderRadius: 2, background: 'transparent', color: '#6B6258', cursor: 'pointer', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
        + Add Selection
      </button>
    </div>
  );
}

function CoiRow({ label, vendorName, value, onChange, onPush }) {
  const status = coiStatus(value);
  const cs = status ? COI_STYLES[status] : null;
  const [pushing, setPushing] = useState(false);
  const [pushed, setPushed] = useState(false);
  return (
    <div style={{ marginBottom: 6 }}>
      <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', color: '#A39B8E', marginBottom: 2 }}>{label}</div>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
        <input type="date" value={value || ''} onChange={e => { onChange(e.target.value); setPushed(false); }} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, padding: '4px 6px', border: '1px solid #E5DDD0', borderRadius: 2 }} />
        {cs && <span style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', padding: '3px 6px', borderRadius: 2, border: `1px solid ${cs.border}`, background: cs.bg, color: cs.text }}>{cs.label}</span>}
        {value && <button onClick={async () => { setPushing(true); const ok = await onPush(`COI Expires: ${vendorName} - ${label}`, value); setPushed(ok); setPushing(false); }} style={{ fontSize: 10, fontWeight: 700, color: pushed ? '#3D5A40' : '#6B6258', background: 'none', border: '1px dashed #C1B8A6', borderRadius: 2, padding: '3px 6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 3 }}>
          <Calendar size={10} /> {pushing ? 'Adding...' : pushed ? 'Added ✓' : 'Add to Calendar'}
        </button>}
      </div>
    </div>
  );
}

function VendorsTab({ project, onAdd, onUpdate, onDelete, onPushCalendar }) {
  const vendors = project.vendors || [];
  const iStyle = { width: '100%', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, padding: '5px 7px', border: '1px solid #E5DDD0', borderRadius: 2, background: '#fff' };
  return (
    <div style={{ padding: 10 }}>
      {vendors.length === 0 && <div style={{ fontSize: 12, color: '#6B6258', fontStyle: 'italic', marginBottom: 8 }}>No vendors yet.</div>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {vendors.map(v => (
          <div key={v.id} style={{ border: '1px solid #E5DDD0', borderRadius: 2, padding: 10, background: '#FAF8F4' }}>
            <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
              <input style={{ ...iStyle, flex: 2, fontWeight: 700 }} value={v.name || ''} placeholder="Vendor name" onChange={e => onUpdate(v.id, { name: e.target.value })} />
              <input style={{ ...iStyle, flex: 1 }} value={v.trade || ''} placeholder="Trade" onChange={e => onUpdate(v.id, { trade: e.target.value })} />
              <button onClick={() => onDelete(v.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#C1B8A6' }}><Trash2 size={13} /></button>
            </div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
              <input style={{ ...iStyle, flex: 1 }} value={v.phone || ''} placeholder="Phone" onChange={e => onUpdate(v.id, { phone: e.target.value })} />
              <input style={{ ...iStyle, flex: 1 }} value={v.email || ''} placeholder="Email" onChange={e => onUpdate(v.id, { email: e.target.value })} />
            </div>
            <div style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', color: '#A39B8E', marginBottom: 2 }}>Vendor Documents Folder (Google Drive)</div>
              <input style={iStyle} value={v.docsLink || ''} placeholder="https://drive.google.com/..." onChange={e => onUpdate(v.id, { docsLink: e.target.value })} />
              {v.docsLink && <a href={v.docsLink} target="_blank" rel="noopener noreferrer" style={{ fontSize: 10, fontWeight: 700, color: '#3B6E8F', display: 'inline-block', marginTop: 3 }}>Open folder →</a>}
            </div>
            <div style={{ borderTop: '1px solid #E5DDD0', paddingTop: 8 }}>
              <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', color: '#A39B8E', marginBottom: 6 }}>Certificates of Insurance</div>
              <CoiRow label="General Liability Expires" vendorName={v.name || 'Vendor'} value={v.glExp || ''} onChange={val => onUpdate(v.id, { glExp: val })} onPush={onPushCalendar} />
              <CoiRow label="Workers Comp Expires" vendorName={v.name || 'Vendor'} value={v.wcExp || ''} onChange={val => onUpdate(v.id, { wcExp: val })} onPush={onPushCalendar} />
            </div>
          </div>
        ))}
      </div>
      <button onClick={() => onAdd({ name: '', trade: '', phone: '', email: '', docsLink: '', glExp: '', wcExp: '' })} style={{ width: '100%', marginTop: 8, padding: '7px', border: '1.5px dashed #C1B8A6', borderRadius: 2, background: 'transparent', color: '#6B6258', cursor: 'pointer', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
        + Add Vendor
      </button>
    </div>
  );
}

function BudgetTab({ project, onAdd, onUpdate, onDelete, onAddCO, onUpdateCO, onDeleteCO }) {
  const items = project.budget || [];
  const cos = project.changeOrders || [];
  const totEst = items.reduce((s, i) => s + (Number(i.estimated) || 0), 0);
  const totAct = items.reduce((s, i) => s + (Number(i.actual) || 0), 0);
  const approvedCO = cos.filter(c => c.status === 'Approved').reduce((s, c) => s + (Number(c.amount) || 0), 0);
  const iStyle = { width: '100%', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, padding: '5px 7px', border: '1px solid #E5DDD0', borderRadius: 2, background: '#fff' };

  return (
    <div style={{ padding: 10 }}>
      {items.length === 0 && <div style={{ fontSize: 12, color: '#6B6258', fontStyle: 'italic', padding: '8px 4px' }}>No budget items yet.</div>}
      {items.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', gap: 6, fontSize: 9, fontWeight: 700, textTransform: 'uppercase', color: '#A39B8E', padding: '0 4px' }}>
            <div style={{ flex: 2 }}>Item</div>
            <div style={{ flex: 1 }}>Estimated</div>
            <div style={{ flex: 1 }}>Actual</div>
            <div style={{ width: 20 }} />
          </div>
          {items.map(item => {
            const diff = (Number(item.actual) || 0) - (Number(item.estimated) || 0);
            return (
              <div key={item.id} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <input style={{ ...iStyle, flex: 2 }} value={item.description} placeholder="Description" onChange={e => onUpdate(item.id, { description: e.target.value })} />
                <input style={{ ...iStyle, flex: 1 }} type="number" value={item.estimated} placeholder="0" onChange={e => onUpdate(item.id, { estimated: e.target.value })} />
                <div style={{ flex: 1 }}>
                  <input style={iStyle} type="number" value={item.actual} placeholder="0" onChange={e => onUpdate(item.id, { actual: e.target.value })} />
                  {(item.estimated || item.actual) ? <div style={{ fontSize: 9, fontWeight: 700, color: diff > 0 ? '#C1440E' : '#3D5A40', paddingLeft: 2 }}>{diff > 0 ? '+' : ''}{fmtMoney(diff)}</div> : null}
                </div>
                <button onClick={() => onDelete(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#C1B8A6', width: 20 }}><Trash2 size={12} /></button>
              </div>
            );
          })}
          <div style={{ display: 'flex', gap: 6, borderTop: '2px solid #1A1A1A', paddingTop: 6, marginTop: 2 }}>
            <div style={{ flex: 2, fontSize: 11, fontWeight: 700, textTransform: 'uppercase' }}>Base Contract</div>
            <div style={{ flex: 1, fontSize: 12, fontWeight: 700 }}>{fmtMoney(totEst)}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>{fmtMoney(totAct)}</div>
              <div style={{ fontSize: 9, fontWeight: 700, color: totAct - totEst > 0 ? '#C1440E' : '#3D5A40' }}>
                {totAct - totEst === 0 ? 'On budget' : totAct - totEst > 0 ? `${fmtMoney(totAct - totEst)} over` : `${fmtMoney(Math.abs(totAct - totEst))} under`}
              </div>
            </div>
            <div style={{ width: 20 }} />
          </div>
          {approvedCO !== 0 && (
            <div style={{ display: 'flex', gap: 6, background: '#E3EBE4', borderRadius: 2, padding: '6px 4px' }}>
              <div style={{ flex: 2, fontSize: 11, fontWeight: 700, color: '#3D5A40' }}>Revised Total</div>
              <div style={{ flex: 1, fontSize: 12, fontWeight: 700, color: '#3D5A40' }}>{fmtMoney(totEst + approvedCO)}</div>
              <div style={{ flex: 1, fontSize: 9, color: '#3D5A40', fontWeight: 700 }}>+{fmtMoney(approvedCO)} approved COs</div>
              <div style={{ width: 20 }} />
            </div>
          )}
        </div>
      )}
      <button onClick={() => onAdd({ description: '', estimated: '', actual: '' })} style={{ width: '100%', marginTop: 8, padding: '7px', border: '1.5px dashed #C1B8A6', borderRadius: 2, background: 'transparent', color: '#6B6258', cursor: 'pointer', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
        + Add Line Item
      </button>

      <div style={{ marginTop: 16, borderTop: '2px solid #1A1A1A', paddingTop: 10 }}>
        <div className="oswald" style={{ fontSize: 14, fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>Change Orders</div>
        {cos.length === 0 && <div style={{ fontSize: 12, color: '#6B6258', fontStyle: 'italic', marginBottom: 8 }}>No change orders yet.</div>}
        {cos.map((co, idx) => {
          const statusColors = { Pending: { bg: '#FBF1DD', color: '#B07D3F', border: '#EAD9AE' }, Approved: { bg: '#E3EBE4', color: '#3D5A40', border: '#B9CCBB' }, Rejected: { bg: '#EDE7DC', color: '#A39B8E', border: '#D8CFC0' } };
          const sc = statusColors[co.status] || statusColors.Pending;
          return (
            <div key={co.id} style={{ border: `1px solid ${sc.border}`, borderLeft: `4px solid ${sc.border}`, borderRadius: 2, padding: '8px 10px', marginBottom: 6, background: '#fff' }}>
              <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#A39B8E', minWidth: 30 }}>CO-{String(idx+1).padStart(2,'0')}</div>
                <input style={{ ...iStyle, flex: 1 }} value={co.description} placeholder="Scope change description..." onChange={e => onUpdateCO(co.id, { description: e.target.value })} />
                <input style={{ ...iStyle, width: 90 }} type="number" value={co.amount} placeholder="Amount" onChange={e => onUpdateCO(co.id, { amount: e.target.value })} />
                <button onClick={() => onDeleteCO(co.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#C1B8A6' }}><Trash2 size={12} /></button>
              </div>
              <div style={{ display: 'flex', gap: 6, paddingLeft: 36 }}>
                {['Pending', 'Approved', 'Rejected'].map(opt => (
                  <button key={opt} onClick={() => onUpdateCO(co.id, { status: opt })} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, textTransform: 'uppercase', padding: '3px 8px', borderRadius: 2, border: `1px solid ${statusColors[opt].border}`, background: co.status === opt ? statusColors[opt].bg : 'transparent', color: co.status === opt ? statusColors[opt].color : '#A39B8E', cursor: 'pointer' }}>{opt}</button>
                ))}
                {co.amount && <span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 700, color: Number(co.amount) >= 0 ? '#C1440E' : '#3D5A40' }}>{Number(co.amount) >= 0 ? '+' : ''}{fmtMoney(Number(co.amount))}</span>}
              </div>
            </div>
          );
        })}
        <button onClick={() => onAddCO({ description: '', amount: '', status: 'Pending' })} style={{ width: '100%', padding: '7px', border: '1.5px dashed #C1B8A6', borderRadius: 2, background: 'transparent', color: '#6B6258', cursor: 'pointer', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
          + Add Change Order
        </button>
      </div>
    </div>
  );
}

const LEAD_STATUSES = ['New', 'Contacted', 'Quoted', 'Won', 'Lost'];
const LEAD_STATUS_STYLES = {
  New:       { bg: '#EDE7DC', text: '#6B6258',  border: '#D8CFC0' },
  Contacted: { bg: '#FBF1DD', text: '#B07D3F',  border: '#EAD9AE' },
  Quoted:    { bg: '#DCE8F5', text: '#3B6E8F',  border: '#A8C4DD' },
  Won:       { bg: '#3D5A40', text: '#F5F1E8',  border: '#3D5A40' },
  Lost:      { bg: '#EDE7DC', text: '#A39B8E',  border: '#D8CFC0' },
};

function LeadsPanel({ onClose }) {
  const [leads, setLeads] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jb_leads') || '[]'); } catch { return []; }
  });
  const [callModal, setCallModal] = useState(null);
  const iStyle = { width: '100%', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, padding: '5px 7px', border: '1px solid #E5DDD0', borderRadius: 2, background: '#fff' };

  function saveLead(updated) {
    setLeads(updated);
    try { localStorage.setItem('jb_leads', JSON.stringify(updated)); } catch {}
  }
  function addLead() {
    saveLead([...leads, { id: Math.random().toString(36).slice(2), name: '', phone: '', email: '', scope: '', notes: '', value: '', followUp: '', status: 'New' }]);
  }
  function updateLead(id, updates) {
    saveLead(leads.map(l => l.id === id ? { ...l, ...updates } : l));
  }
  function deleteLead(id) {
    saveLead(leads.filter(l => l.id !== id));
  }

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(26,26,26,0.6)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', zIndex: 100, overflowY: 'auto', padding: '24px 16px' }}>
      <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: 680, background: '#F5F1E8', border: '2px solid #1A1A1A', borderRadius: 3, fontFamily: "'JetBrains Mono', monospace" }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', borderBottom: '2px solid #1A1A1A', background: '#1A1A1A' }}>
          <div className="oswald" style={{ fontSize: 18, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: '#F5F1E8' }}>Leads Pipeline</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#F5F1E8', fontSize: 20 }}>✕</button>
        </div>

        <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {leads.length === 0 && <div style={{ fontSize: 12, color: '#6B6258', fontStyle: 'italic', textAlign: 'center', padding: 20 }}>No leads yet — add your first one below.</div>}

          {leads.map(lead => {
            const ss = LEAD_STATUS_STYLES[lead.status] || LEAD_STATUS_STYLES.New;
            return (
              <div key={lead.id} style={{ border: '1px solid #E5DDD0', borderRadius: 2, padding: 12, background: lead.status === 'Won' ? '#E3EBE4' : lead.status === 'Lost' ? '#FAF8F4' : '#FFFFFF' }}>
                <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                  <input style={{ ...iStyle, flex: 2, fontWeight: 700, fontSize: 13 }} value={lead.name} placeholder="Client / Lead Name" onChange={e => updateLead(lead.id, { name: e.target.value })} />
                  <select value={lead.status} onChange={e => updateLead(lead.id, { status: e.target.value })} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, textTransform: 'uppercase', padding: '4px 6px', borderRadius: 2, border: `1px solid ${ss.border}`, background: ss.bg, color: ss.text, flex: 1 }}>
                    {LEAD_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <button onClick={() => deleteLead(lead.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#C1B8A6' }}>✕</button>
                </div>
                <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                  <input style={{ ...iStyle, flex: 1 }} value={lead.phone} placeholder="Phone" onChange={e => updateLead(lead.id, { phone: e.target.value })} />
                  <input style={{ ...iStyle, flex: 1 }} value={lead.email} placeholder="Email" onChange={e => updateLead(lead.id, { email: e.target.value })} />
                  <input style={{ ...iStyle, flex: 1 }} value={lead.value} placeholder="Est. Value $" type="number" onChange={e => updateLead(lead.id, { value: e.target.value })} />
                </div>
                <input style={{ ...iStyle, marginBottom: 6 }} value={lead.scope} placeholder="Project scope / description..." onChange={e => updateLead(lead.id, { scope: e.target.value })} />
                <div style={{ display: 'flex', gap: 8 }}>
                  <input style={{ ...iStyle, flex: 1 }} value={lead.notes} placeholder="Notes..." onChange={e => updateLead(lead.id, { notes: e.target.value })} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                    <label style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', color: '#A39B8E', whiteSpace: 'nowrap' }}>Follow Up</label>
                    <input type="date" value={lead.followUp} onChange={e => updateLead(lead.id, { followUp: e.target.value })} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, padding: '4px 6px', border: '1px solid #E5DDD0', borderRadius: 2 }} />
                  </div>
                  <button onClick={() => setCallModal({ lead })} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, color: '#3B6E8F', background: 'none', border: '1px solid #3B6E8F', borderRadius: 2, padding: '4px 8px', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                    📅 Schedule Call
                  </button>
                </div>
              </div>
            );
          })}

          <button onClick={addLead} style={{ width: '100%', padding: '10px', border: '1.5px dashed #C1B8A6', borderRadius: 2, background: 'transparent', color: '#6B6258', cursor: 'pointer', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
            + Add Lead
          </button>

          {leads.length > 0 && (
            <div style={{ display: 'flex', gap: 16, padding: '10px 0', borderTop: '1px solid #E5DDD0', fontSize: 11, flexWrap: 'wrap' }}>
              {LEAD_STATUSES.map(s => {
                const count = leads.filter(l => l.status === s).length;
                const val = leads.filter(l => l.status === s).reduce((sum, l) => sum + (Number(l.value) || 0), 0);
                if (count === 0) return null;
                const ss = LEAD_STATUS_STYLES[s];
                return (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', padding: '2px 6px', borderRadius: 2, border: `1px solid ${ss.border}`, background: ss.bg, color: ss.text }}>{s}</span>
                    <span style={{ fontWeight: 700 }}>{count}</span>
                    {val > 0 && <span style={{ color: '#6B6258' }}>{fmtMoney(val)}</span>}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      {callModal && (
        <div onClick={() => setCallModal(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(26,26,26,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#F5F1E8', border: '2px solid #1A1A1A', borderRadius: 3, padding: 20, width: 300, fontFamily: "'JetBrains Mono', monospace" }}>
            <div className="oswald" style={{ fontSize: 15, fontWeight: 700, textTransform: 'uppercase', marginBottom: 4 }}>Schedule Call</div>
            <div style={{ fontSize: 12, color: '#6B6258', marginBottom: 12 }}>{callModal.lead.name}</div>
            <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Date</label>
            <input type="date" value={callModal.date || ''} onChange={e => setCallModal(m => ({ ...m, date: e.target.value }))}
              style={{ width: '100%', padding: 8, border: '1px solid #C1B8A6', borderRadius: 2, fontFamily: "'JetBrains Mono', monospace", fontSize: 13, marginBottom: 10 }} />
            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Start</label>
                <input type="time" value={callModal.startTime || '09:00'} onChange={e => setCallModal(m => ({ ...m, startTime: e.target.value }))}
                  style={{ width: '100%', padding: 8, border: '1px solid #C1B8A6', borderRadius: 2, fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>End</label>
                <input type="time" value={callModal.endTime || '10:00'} onChange={e => setCallModal(m => ({ ...m, endTime: e.target.value }))}
                  style={{ width: '100%', padding: 8, border: '1px solid #C1B8A6', borderRadius: 2, fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }} />
              </div>
            </div>
            <button onClick={async () => {
              if (!callModal.date) return;
              setCallModal(null);
              await fetch('https://api.anthropic.com/v1/messages', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  model: 'claude-sonnet-4-6', max_tokens: 500,
                  messages: [{ role: 'user', content: `Create a Google Calendar event titled "Call - ${callModal.lead.name}" on ${callModal.date} from ${callModal.startTime || '09:00'} to ${callModal.endTime || '10:00'}. Confirm when done.` }],
                  mcp_servers: [{ type: 'url', url: 'https://calendarmcp.googleapis.com/mcp/v1', name: 'google-calendar' }],
                }),
              });
            }} style={{ width: '100%', background: '#3B6E8F', color: '#F5F1E8', border: 'none', borderRadius: 2, padding: 10, fontWeight: 700, fontSize: 12, textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'JetBrains Mono', monospace" }}>
              Add to Google Calendar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function JobBoard() {
  const [projects, setProjects] = useState(PROJECTS);
  const [expanded, setExpanded] = useState({ lewisbay: true, pondview: true, willow: true, hudson: true, powers: true, sachem: true });
  const [filter, setFilter] = useState('all');
  const [newTaskProject, setNewTaskProject] = useState(null);
  const [newTaskText, setNewTaskText] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [calendarEvents, setCalendarEvents] = useState([]);
  const [calLoading, setCalLoading] = useState(false);
  const [calError, setCalError] = useState(null);
  const [newEvent, setNewEvent] = useState({ title: '', date: '', startTime: '09:00', endTime: '10:00', show: false });
  const [activeTab, setActiveTab] = useState({});
  const [scheduleNotes, setScheduleNotes] = useState(null);
  const [scheduleModal, setScheduleModal] = useState(null);
  const [showLeads, setShowLeads] = useState(false);
  const [newProjectModal, setNewProjectModal] = useState(false);
  const [newProjectForm, setNewProjectForm] = useState({ name: '', location: '' });
  const [coModal, setCoModal] = useState(null);
  const [dragId, setDragId] = useState(null);

  function onDragStart(id) { setDragId(id); }
  function onDragOver(e, id) {
    e.preventDefault();
    if (id === dragId) return;
    setProjects(prev => {
      const from = prev.findIndex(p => p.id === dragId);
      const to = prev.findIndex(p => p.id === id);
      const next = [...prev];
      next.splice(to, 0, next.splice(from, 1)[0]);
      return next;
    });
  }
  function onDragEnd() { setDragId(null); } // { co, idx, project } // { projectId, projectName }

  useEffect(() => {
    (async () => {
      try {
        const result = await window.storage.get('jb_projects');
        if (result && result.value) {
          const saved = JSON.parse(result.value);
          const savedIds = new Set(saved.map(p => p.id));
          const backfilled = saved.map(p => {
            const initial = PROJECTS.find(ip => ip.id === p.id);
            return {
              budget: initial ? initial.budget : [],
              changeOrders: [],
              vendors: [],
              selections: [],
              ...p,
              budget: (p.budget && p.budget.length > 0) ? p.budget : (initial ? initial.budget : []),
            };
          });
          const merged = [...backfilled, ...PROJECTS.filter(p => !savedIds.has(p.id))];
          setProjects(merged);
        }
      } catch(e) {}
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    window.storage.set('jb_projects', JSON.stringify(projects)).catch(() => {});
  }, [projects, loaded]);

  const allTasks = useMemo(() => {
    const list = [];
    projects.forEach(p => p.tasks.forEach(t => list.push({ ...t, projectId: p.id })));
    return list;
  }, [projects]);

  const stats = useMemo(() => ({
    total: allTasks.length,
    done: allTasks.filter(t => t.status === 'Done').length,
    inProgress: allTasks.filter(t => t.status === 'In Progress').length,
    high: allTasks.filter(t => t.priority === 'High' && t.status !== 'Done').length,
    overdue: allTasks.filter(t => isOverdue(t.due) && t.status !== 'Done').length,
  }), [allTasks]);

  function updateTask(projectId, taskId, updates) {
    setProjects(prev => prev.map(p =>
      p.id !== projectId ? p : { ...p, tasks: p.tasks.map(t => t.id === taskId ? { ...t, ...updates } : t) }
    ));
  }

  function deleteTask(projectId, taskId) {
    setProjects(prev => prev.map(p =>
      p.id !== projectId ? p : { ...p, tasks: p.tasks.filter(t => t.id !== taskId) }
    ));
  }

  function addTask(projectId, text) {
    if (!text.trim()) return;
    setProjects(prev => prev.map(p =>
      p.id !== projectId ? p : { ...p, tasks: [...p.tasks, { id: uid(), text: text.trim(), status: 'Not Started', priority: 'Medium', due: '' }] }
    ));
    setNewTaskText('');
    setNewTaskProject(null);
  }

  function cycleStatus(projectId, taskId, current) {
    const next = STATUS_OPTIONS[(STATUS_OPTIONS.indexOf(current) + 1) % STATUS_OPTIONS.length];
    updateTask(projectId, taskId, { status: next });
  }

  async function loadCalendar() {
    setCalLoading(true); setCalError(null);
    try {
      const today = new Date();
      const end = new Date(today); end.setDate(end.getDate() + 21);
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6', max_tokens: 1000,
          messages: [{ role: 'user', content: `List my calendar events from ${today.toISOString().slice(0,10)} to ${end.toISOString().slice(0,10)}. Respond ONLY with a JSON array of objects with keys: id (event id), title, date (YYYY-MM-DD), startTime (HH:MM or null), endTime (HH:MM or null), location. If none, respond [].` }],
          mcp_servers: [{ type: 'url', url: 'https://calendarmcp.googleapis.com/mcp/v1', name: 'google-calendar' }],
        }),
      });
      const data = await res.json();
      const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
      const match = text.replace(/```json|```/g, '').trim().match(/\[[\s\S]*\]/);
      setCalendarEvents(match ? JSON.parse(match[0]) : []);
    } catch(e) { setCalError('Could not load calendar.'); }
    setCalLoading(false);
  }

  useEffect(() => { loadCalendar(); }, []);

  async function pushEventToCalendar(title, dateStr, startTime, endTime) {
    const start = startTime ? `${dateStr}T${startTime}:00` : `${dateStr}T00:00:00`;
    const end = endTime ? `${dateStr}T${endTime}:00` : startTime ? `${dateStr}T${startTime}:00` : null;
    const isAllDay = !startTime;
    const prompt = isAllDay
      ? `Create an all-day Google Calendar event titled "${title}" on ${dateStr}. Confirm when done.`
      : `Create a Google Calendar event titled "${title}" on ${dateStr} from ${startTime} to ${endTime || startTime}. Confirm when done.`;
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6', max_tokens: 500,
        messages: [{ role: 'user', content: prompt }],
        mcp_servers: [{ type: 'url', url: 'https://calendarmcp.googleapis.com/mcp/v1', name: 'google-calendar' }],
      }),
    });
    const data = await res.json();
    const ok = (data.content || []).some(b => b.type === 'mcp_tool_result');
    if (ok) loadCalendar();
    return ok;
  }

  function addItem(pid, key, item) {
    setProjects(prev => prev.map(p => p.id !== pid ? p : { ...p, [key]: [...(p[key] || []), { id: uid(), ...item }] }));
  }
  function updateItem(pid, key, itemId, updates) {
    setProjects(prev => prev.map(p => p.id !== pid ? p : { ...p, [key]: (p[key] || []).map(it => it.id === itemId ? { ...it, ...updates } : it) }));
  }
  function deleteItem(pid, key, itemId) {
    setProjects(prev => prev.map(p => p.id !== pid ? p : { ...p, [key]: (p[key] || []).filter(it => it.id !== itemId) }));
  }

  const filteredProjects = projects.map(p => {
    let tasks = p.tasks;
    if (filter === 'high') tasks = tasks.filter(t => t.priority === 'High' && t.status !== 'Done');
    if (filter === 'overdue') tasks = tasks.filter(t => isOverdue(t.due) && t.status !== 'Done');
    if (filter === 'open') tasks = tasks.filter(t => t.status !== 'Done');
    return { ...p, tasks };
  });

  return (
    <div style={{ fontFamily: "'JetBrains Mono', monospace", background: '#F5F1E8', minHeight: '100vh', color: '#1A1A1A' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
        * { box-sizing: border-box; }
        .oswald { font-family: 'Oswald', sans-serif; }
      `}</style>

      <header style={{ borderBottom: '3px solid #1A1A1A', padding: '20px 24px', background: '#F5F1E8' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div className="oswald" style={{ fontSize: 28, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>Job Board</div>
            <div style={{ fontSize: 12, color: '#6B6258', marginTop: 2 }}>Lewis Bay Management LLC</div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[
              { key: 'all', label: 'All' },
              { key: 'open', label: 'Open' },
              { key: 'high', label: `High (${stats.high})` },
              { key: 'overdue', label: `Overdue (${stats.overdue})` },
            ].map(f => (
              <button key={f.key} onClick={() => setFilter(f.key)} style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700,
                textTransform: 'uppercase', padding: '7px 12px', border: '2px solid #1A1A1A',
                borderRadius: 2, cursor: 'pointer',
                background: filter === f.key ? '#1A1A1A' : 'transparent',
                color: filter === f.key ? '#F5F1E8' : '#1A1A1A',
              }}>{f.label}</button>
            ))}
            <button onClick={() => setShowLeads(true)} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, textTransform: 'uppercase', padding: '7px 12px', border: '2px solid #3B6E8F', borderRadius: 2, cursor: 'pointer', background: '#3B6E8F', color: '#F5F1E8' }}>Leads</button>
            <button onClick={() => setNewProjectModal(true)} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, textTransform: 'uppercase', padding: '7px 12px', border: '2px solid #C1440E', borderRadius: 2, cursor: 'pointer', background: '#C1440E', color: '#F5F1E8' }}>+ New Project</button>
            <button onClick={() => {
              const data = JSON.stringify(projects, null, 2);
              const blob = new Blob([data], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url; a.download = `job-board-backup-${new Date().toISOString().slice(0,10)}.json`;
              a.click(); URL.revokeObjectURL(url);
            }} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, textTransform: 'uppercase', padding: '7px 12px', border: '2px solid #3D5A40', borderRadius: 2, cursor: 'pointer', background: 'transparent', color: '#3D5A40' }}>
              ↓ Export
            </button>
            <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, textTransform: 'uppercase', padding: '7px 12px', border: '2px solid #3B6E8F', borderRadius: 2, cursor: 'pointer', background: 'transparent', color: '#3B6E8F' }}>
              ↑ Import
              <input type="file" accept=".json" style={{ display: 'none' }} onChange={e => {
                const file = e.target.files[0]; if (!file) return;
                const reader = new FileReader();
                reader.onload = ev => {
                  try {
                    const data = JSON.parse(ev.target.result);
                    if (Array.isArray(data)) { setProjects(data); alert('Data imported successfully!'); }
                    else alert('Invalid file format.');
                  } catch { alert('Could not read file.'); }
                };
                reader.readAsText(file);
                e.target.value = '';
              }} />
            </label>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 20, marginTop: 16, flexWrap: 'wrap' }}>
          {[
            { label: 'Total', value: stats.total },
            { label: 'In Progress', value: stats.inProgress, color: '#3D5A40' },
            { label: 'Done', value: stats.done, color: '#8B9A8B' },
            { label: 'High Priority', value: stats.high, color: '#C1440E' },
            { label: 'Overdue', value: stats.overdue, color: '#C1440E' },
          ].map(s => (
            <div key={s.label} style={{ borderLeft: `3px solid ${s.color || '#1A1A1A'}`, paddingLeft: 10 }}>
              <div className="oswald" style={{ fontSize: 24, fontWeight: 700, color: s.color || '#1A1A1A' }}>{s.value}</div>
              <div style={{ fontSize: 10, color: '#6B6258', textTransform: 'uppercase', letterSpacing: 0.5 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </header>

      {/* Urgent Action Items Dashboard */}
      {(() => {
        const urgentItems = [];
        projects.forEach(p => {
          p.tasks.forEach(t => {
            if (t.priority === 'Urgent' && t.status !== 'Done') {
              urgentItems.push({ ...t, projectId: p.id, projectName: p.name });
            }
          });
        });
        if (urgentItems.length === 0) return null;
        return (
          <div style={{ padding: '14px 24px', borderBottom: '3px solid #FF0000', background: '#FFF5F5' }}>
            <div className="oswald" style={{ fontSize: 15, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: '#FF0000', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
              🚨 Urgent Action Items — {urgentItems.length} item{urgentItems.length !== 1 ? 's' : ''}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {urgentItems.map(task => {
                const ss = STATUS_STYLES[task.status];
                return (
                  <div key={task.id} style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#FFFFFF', border: '2px solid #FF0000', borderRadius: 2, padding: '8px 12px', flexWrap: 'wrap' }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#FF0000', flexShrink: 0 }} />
                    <div style={{ flex: 1, fontSize: 13, fontWeight: 700, minWidth: 120 }}>{task.text}</div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: '#6B6258', background: '#F5F1E8', padding: '2px 8px', borderRadius: 2 }}>{task.projectName}</div>
                    {task.due && <div style={{ fontSize: 10, fontWeight: 700, color: isOverdue(task.due) ? '#FF0000' : '#6B6258', display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={10} />{fmtDate(task.due)}{isOverdue(task.due) ? ' OVERDUE' : ''}</div>}
                    <button onClick={() => cycleStatus(task.projectId, task.id, task.status)} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, textTransform: 'uppercase', padding: '3px 8px', borderRadius: 2, border: `1px solid ${ss.border}`, background: ss.bg, color: ss.text, cursor: 'pointer', whiteSpace: 'nowrap' }}>{task.status}</button>
                    <button onClick={() => updateTask(task.projectId, task.id, { priority: 'High' })} style={{ fontSize: 10, fontWeight: 700, color: '#A39B8E', background: 'none', border: '1px solid #D8CFC0', borderRadius: 2, padding: '3px 8px', cursor: 'pointer', fontFamily: "'JetBrains Mono', monospace", whiteSpace: 'nowrap' }}>↓ Remove Urgent</button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}

      <div style={{ padding: '12px 24px', borderBottom: '1px solid #D8CFC0', background: '#EDE7DC' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div className="oswald" style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Calendar size={14} /> Upcoming — Google Calendar
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button onClick={() => setNewEvent(e => ({ ...e, show: !e.show }))} style={{ background: 'none', border: '1px solid #C1440E', borderRadius: 2, cursor: 'pointer', color: '#C1440E', fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, padding: '3px 8px' }}>
              + Add Event
            </button>
            <button onClick={loadCalendar} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6B6258', fontSize: 11, fontFamily: "'JetBrains Mono', monospace", display: 'flex', alignItems: 'center', gap: 4 }}>
              <RefreshCw size={12} style={{ animation: calLoading ? 'spin 1s linear infinite' : 'none' }} />
              {calLoading ? 'Loading...' : 'Refresh'}
            </button>
          </div>
        </div>

        {newEvent.show && (
          <div style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              value={newEvent.title}
              onChange={e => setNewEvent(n => ({ ...n, title: e.target.value }))}
              placeholder="Event title..."
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, padding: '5px 8px', border: '1px solid #C1B8A6', borderRadius: 2, flex: 1, minWidth: 160 }}
            />
            <input
              type="date"
              value={newEvent.date}
              onChange={e => setNewEvent(n => ({ ...n, date: e.target.value }))}
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, padding: '5px 8px', border: '1px solid #C1B8A6', borderRadius: 2 }}
            />
            <input
              type="time"
              value={newEvent.startTime}
              onChange={e => setNewEvent(n => ({ ...n, startTime: e.target.value }))}
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, padding: '5px 8px', border: '1px solid #C1B8A6', borderRadius: 2 }}
            />
            <input
              type="time"
              value={newEvent.endTime}
              onChange={e => setNewEvent(n => ({ ...n, endTime: e.target.value }))}
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, padding: '5px 8px', border: '1px solid #C1B8A6', borderRadius: 2 }}
            />
            <button
              onClick={async () => {
                if (!newEvent.title || !newEvent.date) return;
                setNewEvent({ title: '', date: '', startTime: '09:00', endTime: '10:00', show: false });
                await pushEventToCalendar(newEvent.title, newEvent.date, newEvent.startTime, newEvent.endTime);
              }}
              style={{ background: '#C1440E', color: '#F5F1E8', border: 'none', borderRadius: 2, padding: '5px 12px', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, cursor: 'pointer' }}
            >
              Add to Calendar
            </button>
            <button onClick={() => setNewEvent({ title: '', date: '', startTime: '09:00', endTime: '10:00', show: false })} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#A39B8E', fontSize: 16, lineHeight: 1 }}>✕</button>
          </div>
        )}
        {calError && <div style={{ fontSize: 11, color: '#C1440E' }}>{calError}</div>}
        {!calError && !calLoading && calendarEvents.length === 0 && <div style={{ fontSize: 11, color: '#6B6258' }}>No upcoming events found.</div>}
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4 }}>
          {calendarEvents.filter(ev => {
            if (!ev.date) return true;
            const d = new Date(ev.date + 'T23:59:59');
            return d >= new Date();
          }).map((ev, i) => (
            <div key={i} style={{ flex: '0 0 auto', minWidth: 160, background: '#FFFFFF', border: '1px solid #D8CFC0', borderRadius: 2, padding: '7px 10px', fontSize: 11 }}>
              <div style={{ fontWeight: 700, color: '#C1440E', marginBottom: 2 }}>{fmtDate(ev.date)}</div>
              {ev.startTime && <div style={{ fontSize: 9, fontWeight: 700, color: '#6B6258', marginBottom: 2 }}>{ev.startTime}{ev.endTime ? ` – ${ev.endTime}` : ''}</div>}
              <div style={{ fontWeight: 500 }}>{ev.title}</div>
              {ev.location && <div style={{ color: '#6B6258', fontSize: 10, marginTop: 2, display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={9} />{ev.location}</div>}
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>

      {/* Insurance Alerts Banner */}
      {(() => {
        const alerts = [];
        projects.forEach(p => {
          (p.vendors || []).forEach(v => {
            [{ type: 'General Liability', date: v.glExp }, { type: "Workers' Comp", date: v.wcExp }].forEach(({ type, date }) => {
              const status = coiStatus(date);
              if (status === 'expired' || status === 'soon') {
                alerts.push({ vendorName: v.name || 'Unnamed', projectName: p.name, type, date, status });
              }
            });
          });
        });
        if (alerts.length === 0) return null;
        return (
          <div style={{ padding: '12px 24px', borderBottom: '1px solid #D8CFC0', background: '#FBF1DD' }}>
            <div className="oswald" style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, color: '#B07D3F', marginBottom: 8 }}>
              ⚠ Insurance Alerts
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {alerts.sort((a,b) => a.status === 'expired' ? -1 : 1).map((a, i) => {
                const cs = COI_STYLES[a.status];
                return (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', padding: '2px 6px', borderRadius: 2, border: `1px solid ${cs.border}`, background: cs.bg, color: cs.text }}>{cs.label}</span>
                    <span style={{ fontWeight: 700 }}>{a.vendorName}</span>
                    <span style={{ color: '#6B6258' }}>{a.type} — {a.projectName}</span>
                    <span style={{ fontWeight: 700, color: cs.text }}>{a.date}</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}


      {/* This Week Command Center */}
      {(() => {
        const today = new Date(); today.setHours(0,0,0,0);
        const thisWeekKey = today.toISOString().slice(0,10);
        const PROJECT_COLORS = ['#C1440E','#3D5A40','#3B6E8F','#C9A227','#8B5E83','#B07D3F'];
        const active = projects.map((p, idx) => {
          const note = (p.weeklyNotes || {})[thisWeekKey] || '';
          const trades = note.split(',').map(t => t.trim()).filter(Boolean);
          return { p, trades, color: PROJECT_COLORS[idx % PROJECT_COLORS.length] };
        }).filter(({ trades }) => trades.length > 0);
        if (active.length === 0) return null;
        return (
          <div style={{ padding: '14px 24px', borderBottom: '2px solid #1A1A1A', background: '#FFFFFF' }}>
            <div className="oswald" style={{ fontSize: 15, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>
              This Week — {today.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {active.map(({ p, color, trades }) => (
                <div key={p.id} style={{ border: `2px solid ${color}`, borderRadius: 3, overflow: 'hidden', minWidth: 150, flex: '1 1 150px', maxWidth: 240 }}>
                  <div style={{ background: color, padding: '6px 10px' }}>
                    <div className="oswald" style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF', textTransform: 'uppercase' }}>{p.name}</div>
                    {p.location && <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.8)' }}>{p.location}</div>}
                  </div>
                  <div style={{ padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {trades.map((trade, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: getTradeColor(trade), flexShrink: 0 }} />
                        <div style={{ fontSize: 11, fontWeight: 700 }}>{trade}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* 8-Week Overview Gantt */}
      {(() => {
        const today = new Date(); today.setHours(0,0,0,0);
        const windowDays = 56;
        const PROJECT_COLORS = ['#C1440E','#3D5A40','#3B6E8F','#C9A227','#8B5E83','#B07D3F'];
        const weeks = Array.from({ length: 8 }, (_, i) => {
          const d = new Date(today); d.setDate(today.getDate() + i * 7);
          return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        });
        const rows = projects.map((p, idx) => {
          const notes = p.weeklyNotes || {};
          const hasNotes = Object.values(notes).some(v => v && v.trim());
          const dated = p.tasks.filter(t => t.due && t.due !== 'ASAP' && !isNaN(new Date(t.due + 'T00:00:00')));
          if (!hasNotes && dated.length === 0) return null;
          const dates = dated.map(t => new Date(t.due + 'T00:00:00'));
          const earliest = dates.length ? new Date(Math.min(...dates)) : today;
          const latest = dates.length ? new Date(Math.max(...dates)) : today;
          const done = p.tasks.filter(t => t.status === 'Done').length;
          const pct = p.tasks.length > 0 ? done / p.tasks.length : 0;
          const barColor = pct === 1 ? '#3D5A40' : pct > 0 ? '#C9A227' : '#D8CFC0';
          const left = Math.max(0, (earliest - today) / (windowDays * 86400000)) * 100;
          const right = Math.min(100, (latest - today) / (windowDays * 86400000)) * 100;
          const width = Math.max(right - left, 1.5);
          const thisWeekKey = today.toISOString().slice(0,10);
          const thisWeekNote = notes[thisWeekKey] || '';
          const thisTrades = thisWeekNote.split(',').map(t => t.trim()).filter(Boolean);
          return { p, idx, barColor, projColor: PROJECT_COLORS[idx % PROJECT_COLORS.length], left, width, thisTrades };
        }).filter(Boolean);
        if (rows.length === 0) return null;
        return (
          <div style={{ padding: '14px 24px', borderBottom: '1px solid #D8CFC0', background: '#FAFAFA' }}>
            <div className="oswald" style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Project Timeline — Next 8 Weeks</div>
            <div style={{ display: 'flex', marginBottom: 4 }}>
              <div style={{ width: 130, flexShrink: 0 }} />
              <div style={{ flex: 1, display: 'flex' }}>
                {weeks.map((w, i) => (
                  <div key={i} style={{ flex: 1, fontSize: 8, color: '#A39B8E', fontWeight: 700, borderLeft: i > 0 ? '1px solid #EDE7DC' : 'none', paddingLeft: 3 }}>{w}</div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {rows.map(({ p, projColor, barColor, left, width, thisTrades }) => (
                <div key={p.id} style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ width: 130, flexShrink: 0, fontSize: 10, fontWeight: 700, paddingRight: 8, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: projColor, flexShrink: 0, display: 'inline-block' }} />
                    {p.name}
                  </div>
                  <div style={{ flex: 1, position: 'relative', height: 22, background: '#F5F1E8', borderRadius: 2 }}>
                    <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: 2, background: '#C1440E', zIndex: 2 }} />
                    <div style={{ position: 'absolute', top: 2, bottom: 2, left: `${left}%`, width: `${width}%`, minWidth: 6, background: barColor, border: `1px solid ${projColor}`, borderRadius: 2, overflow: 'hidden', display: 'flex', alignItems: 'center', paddingLeft: 4 }}>
                      {thisTrades.length > 0 && <span style={{ fontSize: 8, fontWeight: 700, color: '#FFFFFF', whiteSpace: 'nowrap', opacity: 0.9 }}>{thisTrades[0]}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 14, marginTop: 6, fontSize: 9, color: '#6B6258' }}>
              {[['#D8CFC0','Not started'],['#C9A227','In progress'],['#3D5A40','Done'],['#C1440E','Today']].map(([c,l]) => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ width: l==='Today'?2:8, height: 8, background: c, display: 'inline-block', borderRadius: l==='Today'?0:2 }} />{l}
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      <main style={{ padding: '20px 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16 }}>
        {filteredProjects.map(project => {
          const isOpen = expanded[project.id] !== false;
          const done = project.tasks.filter(t => t.status === 'Done').length;
          return (
            <div key={project.id}
              draggable
              onDragStart={() => onDragStart(project.id)}
              onDragOver={e => onDragOver(e, project.id)}
              onDragEnd={onDragEnd}
              style={{ background: '#FFFFFF', border: '2px solid #1A1A1A', borderRadius: 3, opacity: dragId === project.id ? 0.5 : 1, cursor: 'grab' }}>
              <div onClick={() => setExpanded(e => ({ ...e, [project.id]: !isOpen }))}
                style={{ background: '#1A1A1A', color: '#F5F1E8', padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                <div>
                  <div className="oswald" style={{ fontSize: 17, fontWeight: 600 }}>{project.name}</div>
                  {project.location && <div style={{ fontSize: 11, color: '#C1B8A6' }}>{project.location}</div>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <button onClick={e => { e.stopPropagation(); setScheduleNotes({ projectId: project.id, projectName: project.name }); }} style={{ background: 'none', border: '1px solid #C1B8A6', borderRadius: 2, color: '#C1B8A6', fontSize: 9, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", textTransform: 'uppercase', padding: '3px 6px', cursor: 'pointer', letterSpacing: 0.5 }}>
                    Schedule
                  </button>
                  <span style={{ fontSize: 11, color: '#C1B8A6' }}>{done}/{project.tasks.length}</span>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </div>

              {isOpen && (
                <div style={{ display: 'flex', borderBottom: '1px solid #E5DDD0', background: '#FAF8F4' }}>
                  {PROJECT_TABS.map(tab => {
                    const isActive = (activeTab[project.id] || 'Tasks') === tab;
                    return (
                      <button key={tab} onClick={() => setActiveTab(a => ({ ...a, [project.id]: tab }))} style={{
                        flex: 1, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700,
                        textTransform: 'uppercase', letterSpacing: 0.5, padding: '8px 4px',
                        border: 'none', borderBottom: isActive ? '2px solid #C1440E' : '2px solid transparent',
                        background: 'transparent', color: isActive ? '#1A1A1A' : '#A39B8E', cursor: 'pointer',
                      }}>{tab}</button>
                    );
                  })}
                </div>
              )}

              {/* Per-project mini Gantt */}
              {isOpen && (() => {
                const notes = project.weeklyNotes || {};
                const today = new Date(); today.setHours(0,0,0,0);
                const weeks = Array.from({ length: 8 }, (_, i) => {
                  const d = new Date(today); d.setDate(today.getDate() + i * 7);
                  const key = d.toISOString().slice(0,10);
                  const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                  const note = notes[key] || '';
                  const trades = note.split(',').map(t => t.trim()).filter(Boolean);
                  return { key, label, trades, isCurrentWeek: i === 0 };
                });
                const hasAny = weeks.some(w => w.trades.length > 0);
                return (
                  <div style={{ padding: '8px 10px', borderBottom: '1px solid #E5DDD0', background: '#F5F1E8' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', color: '#A39B8E', letterSpacing: 0.5 }}>8-Week Schedule</div>
                      <button onClick={() => setScheduleNotes({ projectId: project.id, projectName: project.name, weekOffset: 0 })} style={{ fontSize: 9, fontWeight: 700, color: '#C1440E', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline', fontFamily: "'JetBrains Mono', monospace" }}>Edit</button>
                    </div>
                    {!hasAny && <div style={{ fontSize: 10, color: '#A39B8E', fontStyle: 'italic' }}>No schedule yet — click Edit to add phases (e.g. "Framing, Electrical")</div>}
                    {hasAny && (
                      <div style={{ display: 'flex', gap: 3 }}>
                        {weeks.map(({ key, label, trades, isCurrentWeek }) => (
                          <div key={key} style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 7, fontWeight: 700, color: isCurrentWeek ? '#C1440E' : '#A39B8E', marginBottom: 3, textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{label}</div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minHeight: 20 }}>
                              {trades.length === 0 && <div style={{ height: 20, background: '#EDE7DC', borderRadius: 2 }} />}
                              {trades.map((trade, ti) => (
                                <div key={ti} style={{ background: getTradeColor(trade), borderRadius: 2, padding: '2px 2px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: isCurrentWeek ? '1px solid rgba(0,0,0,0.2)' : 'none' }}>
                                  <div style={{ fontSize: 7, fontWeight: 700, color: '#FFFFFF', textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%' }}>{trade}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()}

              {isOpen && (activeTab[project.id] || 'Tasks') === 'Tasks' && (
                <div style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {project.tasks.length === 0 && (
                    <div style={{ fontSize: 12, color: '#6B6258', padding: '8px 4px', fontStyle: 'italic' }}>No tasks yet.</div>
                  )}
                  {project.tasks.map(task => {
                    const ss = STATUS_STYLES[task.status];
                    const overdue = isOverdue(task.due);
                    return (
                      <div key={task.id} style={{
                        border: `1px solid ${overdue ? '#C1440E' : '#E5DDD0'}`,
                        borderLeft: `4px solid ${PRIORITY_COLORS[task.priority]}`,
                        borderRadius: 2, padding: '8px 10px',
                        background: task.status === 'Done' ? '#FAF8F4' : '#FFFFFF',
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
                          <input
                            value={task.text}
                            onChange={e => updateTask(project.id, task.id, { text: e.target.value })}
                            style={{ flex: 1, fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, lineHeight: 1.4, border: 'none', background: 'transparent', outline: 'none', color: task.status === 'Done' ? '#A39B8E' : '#1A1A1A', textDecoration: task.status === 'Done' ? 'line-through' : 'none', padding: 0, cursor: 'text' }}
                          />
                          <button onClick={() => deleteTask(project.id, task.id)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#C1B8A6', padding: 0 }}>
                            <Trash2 size={13} />
                          </button>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                          <button onClick={() => cycleStatus(project.id, task.id, task.status)} style={{
                            fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700,
                            textTransform: 'uppercase', letterSpacing: 0.5, padding: '3px 8px',
                            borderRadius: 2, border: `1px solid ${ss.border}`,
                            background: ss.bg, color: ss.text, cursor: 'pointer',
                          }}>{task.status}</button>
                          <select value={task.priority} onChange={e => updateTask(project.id, task.id, { priority: e.target.value })} style={{
                            fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700,
                            padding: '3px 4px', borderRadius: 2,
                            border: `1px solid ${PRIORITY_COLORS[task.priority]}`,
                            color: PRIORITY_COLORS[task.priority], background: 'transparent',
                          }}>
                            {PRIORITY_OPTIONS.map(p => <option key={p} value={p}>{p}</option>)}
                          </select>
                          {task.due && task.due !== 'ASAP' ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                              <input
                                type="date"
                                value={task.due}
                                onChange={async e => {
                                  updateTask(project.id, task.id, { due: e.target.value });
                                  if (window.confirm('Update Google Calendar too?')) {
                                    await pushEventToCalendar(`${project.name} - ${task.text}`, e.target.value, task.time || '09:00', task.time || '10:00');
                                  }
                                }}
                                style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, color: overdue ? '#C1440E' : '#6B6258', border: 'none', background: 'transparent', outline: 'none', cursor: 'pointer', padding: 0 }}
                              />
                              <input
                                type="time"
                                value={task.time || ''}
                                onChange={e => updateTask(project.id, task.id, { time: e.target.value })}
                                style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, color: '#6B6258', border: 'none', background: 'transparent', outline: 'none', cursor: 'pointer', padding: 0, width: 80 }}
                              />
                            </div>
                          ) : task.due === 'ASAP' ? (
                            <span style={{ fontSize: 10, fontWeight: 700, color: '#C1440E' }}>ASAP</span>
                          ) : task.status !== 'Done' ? (
                            <button onClick={() => setScheduleModal({ task: { ...task, projectId: project.id }, projectName: project.name, date: new Date().toISOString().slice(0,10), startTime: '09:00', endTime: '10:00' })} style={{ fontSize: 10, fontWeight: 700, color: '#6B6258', background: 'none', border: '1px dashed #C1B8A6', borderRadius: 2, padding: '3px 6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 3 }}>
                              <Calendar size={10} /> Schedule
                            </button>
                          ) : null}

                        </div>
                      </div>
                    );
                  })}

                  {newTaskProject === project.id ? (
                    <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                      <input autoFocus value={newTaskText} onChange={e => setNewTaskText(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter') addTask(project.id, newTaskText); if (e.key === 'Escape') { setNewTaskProject(null); setNewTaskText(''); } }}
                        placeholder="New task..." style={{ flex: 1, fontFamily: "'JetBrains Mono', monospace", fontSize: 12, padding: '8px 10px', border: '1px solid #C1B8A6', borderRadius: 2, background: '#FAF8F4' }} />
                      <button onClick={() => addTask(project.id, newTaskText)} style={{ background: '#C1440E', color: '#F5F1E8', border: 'none', borderRadius: 2, padding: '0 12px', cursor: 'pointer', fontWeight: 700 }}>Add</button>
                    </div>
                  ) : (
                    <button onClick={() => setNewTaskProject(project.id)} style={{
                      display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center',
                      fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700,
                      textTransform: 'uppercase', letterSpacing: 0.5, padding: '8px', marginTop: 4,
                      border: '1.5px dashed #C1B8A6', borderRadius: 2, background: 'transparent',
                      color: '#6B6258', cursor: 'pointer',
                    }}>
                      <Plus size={13} /> Add Task
                    </button>
                  )}
                </div>
              )}
              {isOpen && (activeTab[project.id] || 'Tasks') === 'Budget' && (
                <BudgetTab
                  project={project}
                  onAdd={item => addItem(project.id, 'budget', item)}
                  onUpdate={(id, u) => updateItem(project.id, 'budget', id, u)}
                  onDelete={id => deleteItem(project.id, 'budget', id)}
                  onAddCO={item => addItem(project.id, 'changeOrders', item)}
                  onUpdateCO={(id, u) => updateItem(project.id, 'changeOrders', id, u)}
                  onDeleteCO={id => deleteItem(project.id, 'changeOrders', id)}
                />
              )}
              {isOpen && (activeTab[project.id] || 'Tasks') === 'Vendors' && (
                <VendorsTab
                  project={project}
                  onAdd={item => addItem(project.id, 'vendors', item)}
                  onUpdate={(id, u) => updateItem(project.id, 'vendors', id, u)}
                  onDelete={id => deleteItem(project.id, 'vendors', id)}
                  onPushCalendar={pushEventToCalendar}
                />
              )}
              {isOpen && (activeTab[project.id] || 'Tasks') === 'Selections' && (
                <SelectionsTab
                  project={project}
                  onAdd={item => addItem(project.id, 'selections', item)}
                  onUpdate={(id, u) => updateItem(project.id, 'selections', id, u)}
                  onDelete={id => deleteItem(project.id, 'selections', id)}
                />
              )}
            </div>
          );
        })}
      </main>



      {newProjectModal && (
        <div onClick={() => setNewProjectModal(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(26,26,26,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#F5F1E8', border: '2px solid #1A1A1A', borderRadius: 3, padding: 20, width: 320, fontFamily: "'JetBrains Mono', monospace" }}>
            <div className="oswald" style={{ fontSize: 16, fontWeight: 700, textTransform: 'uppercase', marginBottom: 14 }}>New Project</div>
            <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Project Name</label>
            <input autoFocus value={newProjectForm.name} onChange={e => setNewProjectForm(f => ({ ...f, name: e.target.value }))}
              placeholder="e.g. 14 Oak Street"
              style={{ width: '100%', padding: 8, border: '1px solid #C1B8A6', borderRadius: 2, fontFamily: "'JetBrains Mono', monospace", fontSize: 13, marginBottom: 10 }} />
            <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Location</label>
            <input value={newProjectForm.location} onChange={e => setNewProjectForm(f => ({ ...f, location: e.target.value }))}
              onKeyDown={e => { if (e.key === 'Enter' && newProjectForm.name.trim()) { setProjects(prev => [{ id: uid(), name: newProjectForm.name.trim(), location: newProjectForm.location.trim(), tasks: [], budget: [], changeOrders: [], vendors: [], selections: [], weeklyNotes: {} }, ...prev]); setNewProjectForm({ name: '', location: '' }); setNewProjectModal(false); }}}
              placeholder="e.g. Barnstable"
              style={{ width: '100%', padding: 8, border: '1px solid #C1B8A6', borderRadius: 2, fontFamily: "'JetBrains Mono', monospace", fontSize: 13, marginBottom: 14 }} />
            <button onClick={() => {
              if (!newProjectForm.name.trim()) return;
              setProjects(prev => [{ id: uid(), name: newProjectForm.name.trim(), location: newProjectForm.location.trim(), tasks: [], budget: [], changeOrders: [], vendors: [], selections: [], weeklyNotes: {} }, ...prev]);
              setNewProjectForm({ name: '', location: '' });
              setNewProjectModal(false);
            }} style={{ width: '100%', background: '#C1440E', color: '#F5F1E8', border: 'none', borderRadius: 2, padding: 10, fontWeight: 700, fontSize: 12, textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'JetBrains Mono', monospace" }}>
              Create Project
            </button>
          </div>
        </div>
      )}

      {showLeads && <LeadsPanel onClose={() => setShowLeads(false)} />}

      {scheduleModal && (
        <div onClick={() => setScheduleModal(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(26,26,26,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#F5F1E8', border: '2px solid #1A1A1A', borderRadius: 3, padding: 20, width: 320, fontFamily: "'JetBrains Mono', monospace" }}>
            <div className="oswald" style={{ fontSize: 16, fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>Schedule Task</div>
            <div style={{ fontSize: 12, color: '#6B6258', marginBottom: 4 }}>{scheduleModal.projectName}</div>
            <div style={{ fontSize: 13, marginBottom: 12 }}>{scheduleModal.task.text}</div>
            <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Date</label>
            <input type="date" value={scheduleModal.date} onChange={e => setScheduleModal(m => ({ ...m, date: e.target.value }))}
              style={{ width: '100%', padding: 8, border: '1px solid #C1B8A6', borderRadius: 2, fontFamily: "'JetBrains Mono', monospace", fontSize: 13, marginBottom: 10 }} />
            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Start Time</label>
                <input type="time" value={scheduleModal.startTime || '09:00'} onChange={e => setScheduleModal(m => ({ ...m, startTime: e.target.value }))}
                  style={{ width: '100%', padding: 8, border: '1px solid #C1B8A6', borderRadius: 2, fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>End Time</label>
                <input type="time" value={scheduleModal.endTime || '10:00'} onChange={e => setScheduleModal(m => ({ ...m, endTime: e.target.value }))}
                  style={{ width: '100%', padding: 8, border: '1px solid #C1B8A6', borderRadius: 2, fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }} />
              </div>
            </div>
            <button onClick={async () => {
              await pushEventToCalendar(`${scheduleModal.projectName} - ${scheduleModal.task.text}`, scheduleModal.date, scheduleModal.startTime, scheduleModal.endTime);
              updateTask(scheduleModal.task.projectId, scheduleModal.task.id, { due: scheduleModal.date });
              setScheduleModal(null);
            }} style={{ width: '100%', background: '#C1440E', color: '#F5F1E8', border: 'none', borderRadius: 2, padding: 10, fontWeight: 700, fontSize: 12, textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'JetBrains Mono', monospace" }}>
              Add to Google Calendar
            </button>
          </div>
        </div>
      )}

      {scheduleNotes && (() => {
        const proj = projects.find(p => p.id === scheduleNotes.projectId);
        const notes = proj ? (proj.weeklyNotes || {}) : {};
        const weekOffset = scheduleNotes.weekOffset || 0;
        const today = new Date(); today.setHours(0,0,0,0);
        const weeks = Array.from({ length: 8 }, (_, i) => {
          const d = new Date(today); d.setDate(today.getDate() + (weekOffset * 8 + i) * 7);
          return { key: d.toISOString().slice(0,10), label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) };
        });
        return (
          <div onClick={() => setScheduleNotes(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(26,26,26,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
            <div onClick={e => e.stopPropagation()} style={{ background: '#F5F1E8', border: '2px solid #1A1A1A', borderRadius: 3, padding: 20, width: 480, maxWidth: '95vw', fontFamily: "'JetBrains Mono', monospace" }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div className="oswald" style={{ fontSize: 16, fontWeight: 700, textTransform: 'uppercase' }}>{scheduleNotes.projectName}</div>
                <button onClick={() => setScheduleNotes(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: '#6B6258' }}>✕</button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <button onClick={() => setScheduleNotes(s => ({ ...s, weekOffset: (s.weekOffset || 0) - 1 }))} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, padding: '5px 12px', border: '1px solid #C1B8A6', borderRadius: 2, background: '#fff', cursor: 'pointer' }}>← Back</button>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#6B6258', textAlign: 'center' }}>
                  {weekOffset === 0 && <span style={{ color: '#C1440E', marginRight: 6 }}>● Current</span>}
                  {weeks[0].label} — {weeks[7].label}
                </div>
                <button onClick={() => setScheduleNotes(s => ({ ...s, weekOffset: (s.weekOffset || 0) + 1 }))} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, padding: '5px 12px', border: '1px solid #C1B8A6', borderRadius: 2, background: '#fff', cursor: 'pointer' }}>Next →</button>
              </div>
              {weekOffset !== 0 && (
                <div style={{ textAlign: 'center', marginBottom: 8 }}>
                  <button onClick={() => setScheduleNotes(s => ({ ...s, weekOffset: 0 }))} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, color: '#C1440E', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>Jump to current week</button>
                </div>
              )}
              <div style={{ fontSize: 9, color: '#6B6258', marginBottom: 8, fontStyle: 'italic' }}>Separate multiple trades with commas: "Framing, Electrical, Plumbing"</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {weeks.map(({ key, label }, i) => {
                  const isCurrentWeek = weekOffset === 0 && i === 0;
                  return (
                    <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: isCurrentWeek ? '#C1440E' : '#A39B8E', width: 80, flexShrink: 0 }}>
                        {isCurrentWeek ? '● ' : ''}{label.split(',')[0]}
                      </div>
                      <input
                        value={notes[key] || ''}
                        onChange={e => {
                          const updated = { ...notes, [key]: e.target.value };
                          setProjects(prev => prev.map(p => p.id !== scheduleNotes.projectId ? p : { ...p, weeklyNotes: updated }));
                        }}
                        placeholder="e.g. Framing, Electrical..."
                        style={{ flex: 1, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, padding: '6px 8px', border: `1px solid ${isCurrentWeek ? '#C1440E' : '#D8CFC0'}`, borderRadius: 2, background: notes[key] ? '#FFFFFF' : '#FAF8F4' }}
                      />
                    </div>
                  );
                })}
              </div>
              <button onClick={() => setScheduleNotes(null)} style={{ width: '100%', marginTop: 14, background: '#1A1A1A', color: '#F5F1E8', border: 'none', borderRadius: 2, padding: 10, fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 700, textTransform: 'uppercase', cursor: 'pointer' }}>Done</button>
            </div>
          </div>
        );
      })()}

      <footer style={{ textAlign: 'center', padding: '16px 0', fontSize: 10, color: '#A39B8E', letterSpacing: 1, textTransform: 'uppercase' }}>
        Tap status to cycle · Not Started → In Progress → Done
      </footer>
    </div>
  );
}
