import React, { useState, useEffect } from 'react';
import api from '../services/api';

const LeaveFormModal = ({ intern, onClose }) => {
  const [formData, setFormData] = useState({
    leaveType: 'Özel İzin',
    startDate: '',
    startTime: '09:00',
    endDate: '',
    endTime: '18:00',
    reason: '',
    approverName: intern.supervisor || '', 
    totalDays: 0,
    totalHours: 0
  });

  useEffect(() => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(`${formData.startDate}T${formData.startTime}`);
      const end = new Date(`${formData.endDate}T${formData.endTime}`);

      if (end > start) {
        const diffMs = end - start;
        const diffHrs = diffMs / (1000 * 60 * 60);
        const diffDays = Math.ceil(diffHrs / 24);

        setFormData(prev => ({
          ...prev,
          totalHours: diffHrs.toFixed(1),
          totalDays: diffDays
        }));
      } else {
        setFormData(prev => ({ ...prev, totalHours: 0, totalDays: 0 }));
      }
    }
  }, [formData.startDate, formData.startTime, formData.endDate, formData.endTime]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1. Veri Hazırlığı
      const fullStartDate = `${formData.startDate}T${formData.startTime}:00`;
      const fullEndDate = `${formData.endDate}T${formData.endTime}:00`;

      const payload = {
        internId: intern.id,
        leaveType: formData.leaveType,
        startDate: fullStartDate,
        endDate: fullEndDate,
        reason: formData.reason,
        approverName: formData.approverName,
        totalDays: Number(formData.totalDays),
        totalHours: Number(formData.totalHours)
      };

      console.log("Giden Veri:", payload);

      await api.post('/Leave', payload);
      
      alert("İzin talebi başarıyla oluşturuldu! ✅");
      onClose();

    } catch (error) {
      console.error("Hata Detayı:", error);
      
     //backend kısmından gelen hata yakalama
      let errorMessage = "Sunucu hatası.";
      
      if (error.response) {
          errorMessage = error.response.data?.message || JSON.stringify(error.response.data);
      } else if (error.message) {
          errorMessage = error.message;
      }

      alert("İŞLEM BAŞARISIZ OLDU!\n\nSebep: " + errorMessage);
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h3>📝 İzin Formu - Yeni</h3>
          <button onClick={onClose} style={styles.closeBtn}>X</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{marginBottom: '20px'}}>
            <label style={styles.label}>İzin Türü</label>
            <div style={{display: 'flex', gap: '20px', marginTop: '5px'}}>
              <label style={{cursor: 'pointer'}}>
                <input 
                  type="radio" name="leaveType" value="Özel İzin"
                  checked={formData.leaveType === 'Özel İzin'}
                  onChange={(e) => setFormData({...formData, leaveType: e.target.value})}
                /> Özel İzin
              </label>
              <label style={{cursor: 'pointer'}}>
                <input 
                  type="radio" name="leaveType" value="Sınav İzni" 
                  checked={formData.leaveType === 'Sınav İzni'}
                  onChange={(e) => setFormData({...formData, leaveType: e.target.value})}
                /> Sınav İzni
              </label>
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.col}>
              <label style={styles.label}>Adı-Soyadı</label>
              <input type="text" value={intern.fullName} disabled style={styles.readOnlyInput} />
            </div>
            <div style={styles.col}>
               <label style={styles.label}>Departman/İşletme</label>
               <input type="text" value={intern.internDepartment || intern.department} disabled style={styles.readOnlyInput} />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.col}>
               <label style={styles.label}>Onaya Gidecek Kişi</label>
               <input 
                  type="text" 
                  value={formData.approverName} 
                  onChange={(e) => setFormData({...formData, approverName: e.target.value})} 
                  placeholder="Sorumlu Kişi Adı"
                  required
                  style={styles.input} 
               />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.col}>
              <label style={styles.label}>Çıkması Gereken Tarih/Saat</label>
              <div style={{display: 'flex', gap: '5px'}}>
                <input type="date" required value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} style={styles.input} />
                <input type="time" required value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})} style={styles.input} />
              </div>
            </div>
            <div style={styles.col}>
              <label style={styles.label}>Dönmesi Gereken Tarih/Saat</label>
              <div style={{display: 'flex', gap: '5px'}}>
                <input type="date" required value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} style={styles.input} />
                <input type="time" required value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} style={styles.input} />
              </div>
            </div>
          </div>

          <div style={{marginTop: '15px'}}>
             <label style={styles.label}>İzin/Görev Sebebi</label>
             <textarea rows="3" required style={{...styles.input, width: '100%', resize: 'none'}} 
                value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} />
          </div>

          <div style={{display: 'flex', justifyContent: 'flex-end', gap: '20px', marginTop: '10px', fontSize: '14px', fontWeight: 'bold'}}>
             <span>Toplam Gün: {formData.totalDays}</span>
             <span>Toplam Saat: {formData.totalHours}</span>
          </div>

          <div style={styles.footer}>
             <button type="submit" style={styles.saveBtn}>ONAYA GÖNDER</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  overlay: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1100 },
  modal: { backgroundColor: '#fff', width: '800px', borderRadius: '10px', padding: '25px', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' },
  header: { display: 'flex', justifyContent: 'space-between', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '10px' },
  closeBtn: { border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer' },
  row: { display: 'flex', gap: '20px', marginBottom: '15px' },
  col: { flex: 1, display: 'flex', flexDirection: 'column' },
  label: { fontSize: '13px', fontWeight: 'bold', color: '#555', marginBottom: '5px' },
  input: { padding: '8px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '14px' },
  readOnlyInput: { padding: '8px', borderRadius: '5px', border: '1px solid #eee', backgroundColor: '#f9f9f9', color: '#666' },
  footer: { display: 'flex', justifyContent: 'flex-end', marginTop: '25px' },
  saveBtn: { padding: '10px 30px', backgroundColor: '#212529', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }
};

export default LeaveFormModal;