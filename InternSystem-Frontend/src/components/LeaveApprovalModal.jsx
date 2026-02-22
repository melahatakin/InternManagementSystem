import React, { useState } from 'react';
import api from '../services/api';

const LeaveApprovalModal = ({ request, onClose, onSuccess }) => {
  const [note, setNote] = useState('');
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [actionType, setActionType] = useState('');

  const handleActionClick = (type) => {
    if (type === 'Approve') {
      submitUpdate('Approve');
    } else {
      setActionType(type);
      setShowNoteInput(true);
    }
  };

  const submitUpdate = async (finalAction, finalNote = '') => {
    try {
      await api.post('/Leave/update-status', {
        id: request.id,
        action: finalAction,
        note: finalNote
      });
      alert("İşlem Başarılı! ✅");
      onSuccess();
      onClose();
    } catch (error) {
      alert("Hata oluştu.");
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h3>📝 İzin Formu - Onay</h3>
          <button onClick={onClose} style={styles.closeBtn}>X</button>
        </div>

        <div style={styles.content}>
           <div style={styles.statusBox}>
              Şu anki Durum: <b>{request.status}</b>
           </div>

           <div style={styles.row}>
             <div style={styles.col}>
               <label style={styles.label}>Adı Soyadı</label>
               <input type="text" value={request.intern?.fullName || ''} disabled style={styles.readOnlyInput} />
             </div>
             <div style={styles.col}>
                <label style={styles.label}>İzin Türü</label>
                <input type="text" value={request.leaveType} disabled style={styles.readOnlyInput} />
             </div>
           </div>

           <div style={styles.row}>
             <div style={styles.col}>
               <label style={styles.label}>Başlangıç</label>
               <input type="text" value={new Date(request.startDate).toLocaleString()} disabled style={styles.readOnlyInput} />
             </div>
             <div style={styles.col}>
                <label style={styles.label}>Bitiş</label>
                <input type="text" value={new Date(request.endDate).toLocaleString()} disabled style={styles.readOnlyInput} />
             </div>
           </div>
           
           <div style={{marginTop: 10}}>
              <label style={styles.label}>İzin Sebebi</label>
              <textarea style={{...styles.readOnlyInput, width: '100%', height: '60px'}} value={request.reason} disabled />
           </div>

           {showNoteInput && (
             <div style={{marginTop: 15, border: '1px solid #dc3545', padding: 10, borderRadius: 5, backgroundColor: '#fff5f5'}}>
                <label style={{fontWeight: 'bold', color: '#dc3545'}}>
                    {actionType === 'Reject' ? 'Ret Sebebi:' : 'Revize Notu:'}
                </label>
                <textarea 
                    style={{width: '100%', marginTop: 5, padding: 5}} rows="3"
                    value={note} onChange={(e) => setNote(e.target.value)}
                />
                <button 
                    style={{...styles.actionBtn, backgroundColor: '#dc3545', marginTop: 5}}
                    onClick={() => submitUpdate(actionType, note)}
                >Gönder</button>
             </div>
           )}
        </div>

        {!showNoteInput && (
          <div style={styles.footer}>
             <button style={{...styles.bigBtn, backgroundColor: '#6c757d'}} onClick={onClose}>İPTAL</button>
             <button style={{...styles.bigBtn, backgroundColor: '#ffc107', color: 'black'}} onClick={() => handleActionClick('Revize')}>REVİZE</button>
             <button style={{...styles.bigBtn, backgroundColor: '#28a745'}} onClick={() => handleActionClick('Approve')}>ONAYLA</button>
             <button style={{...styles.bigBtn, backgroundColor: '#dc3545'}} onClick={() => handleActionClick('Reject')}>RET</button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  overlay: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1200 },
  modal: { backgroundColor: 'white', width: '700px', borderRadius: '8px', padding: '20px', boxShadow: '0 5px 15px rgba(0,0,0,0.3)' },
  header: { display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ddd', paddingBottom: '10px', marginBottom: '15px' },
  closeBtn: { background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' },
  statusBox: { padding: '10px', backgroundColor: '#e9ecef', borderRadius: '5px', marginBottom: '15px', textAlign: 'center' },
  row: { display: 'flex', gap: '15px', marginBottom: '10px' },
  col: { flex: 1, display: 'flex', flexDirection: 'column' },
  label: { fontSize: '12px', fontWeight: 'bold', color: '#555', marginBottom: '3px' },
  readOnlyInput: { padding: '8px', border: '1px solid #ccc', borderRadius: '4px', backgroundColor: '#f8f9fa', color: '#333' },
  footer: { display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '15px' },
  bigBtn: { padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', color: 'white', fontWeight: 'bold', minWidth: '80px' },
  actionBtn: { padding: '5px 15px', border: 'none', borderRadius: '3px', cursor: 'pointer', color: 'white' }
};

export default LeaveApprovalModal;