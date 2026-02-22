import React, { useState, useEffect } from 'react';
import api from '../services/api';

const AddInternModal = ({ onClose, onSuccess, internToEdit = null }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    tcNo: '',
    email: '',
    residenceAddress: '',
    phoneNumber: '',
    companyCode: '',
    internDepartment: '',
    workstation: '',
    schoolName: '',
    department: '',
    internshipDays: '',
    supervisor: '',
    schoolMentorName: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    internshipType: ''
  });
  useEffect(() => {
    if (internToEdit) {
      setFormData({
        ...internToEdit,
        residenceAddress: internToEdit.residenceAddress || '',
        phoneNumber: internToEdit.phoneNumber || '',
        companyCode: internToEdit.companyCode || '',
        internDepartment: internToEdit.internDepartment || '',
        workstation: internToEdit.workstation || '',
        internshipDays: internToEdit.internshipDays || '',
        supervisor: internToEdit.supervisor || '',
        schoolMentorName: internToEdit.schoolMentorName || '',
        emergencyContactName: internToEdit.emergencyContactName || '',
        emergencyContactPhone: internToEdit.emergencyContactPhone || '',
        internshipType: internToEdit.internshipType || ''
      });
    }
  }, [internToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.supervisor) {
      alert("Lütfen 'Sorumlu Kişi' alanını doldurunuz.");
      return;
    }

    try {
      if (internToEdit) {
        await api.put(`/Intern/${internToEdit.id}`, formData);
        alert("Stajyer güncellendi! ✅");
      } else {
        await api.post('/Intern', formData);
        alert("Stajyer eklendi! ✅");
      }
      onSuccess(); 
      onClose();   
    } catch (error) {
      console.error("Hata:", error);
      alert("Bir hata oluştu.");
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h3>{internToEdit ? 'Stajyer Düzenle' : 'Yeni Stajyer Kaydı'}</h3>
          <button onClick={onClose} style={styles.closeBtn}>X</button>
        </div>

        <form onSubmit={handleSubmit}>
          <h4 style={styles.sectionTitle}>Kişisel Bilgiler</h4>
          <div style={styles.row}>
            <div style={styles.col}>
              <label style={styles.label}>Adı-Soyadı</label>
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} style={styles.input} required />
            </div>
            <div style={styles.col}>
              <label style={styles.label}>TC No</label>
              <input type="text" name="tcNo" value={formData.tcNo} onChange={handleChange} style={styles.input} maxLength="11" required />
            </div>
             <div style={styles.col}>
              <label style={styles.label}>E-Posta</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} style={styles.input} />
            </div>
          </div>
          
          <div style={styles.row}>
             <div style={styles.col}>
              <label style={styles.label}>İkamet (İl/İlçe)</label>
              <input type="text" name="residenceAddress" value={formData.residenceAddress} onChange={handleChange} style={styles.input} placeholder="Konya/Selçuklu" />
            </div>
            <div style={styles.col}>
              <label style={styles.label}>Cep Telefonu</label>
              <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} style={styles.input} placeholder="555-555-5555" />
            </div>
          </div>

          <hr style={styles.divider}/>
          <h4 style={styles.sectionTitle}>Şirket ve Okul Bilgileri</h4>
          <div style={styles.row}>
            <div style={styles.col}>
              <label style={styles.label}>Şirketi</label>
              <input type="text" name="companyCode" value={formData.companyCode} onChange={handleChange} style={styles.input} placeholder="Örn: Medaş" />
            </div>
            <div style={styles.col}>
              <label style={styles.label}>Departmanı</label>
              <input type="text" name="internDepartment" value={formData.internDepartment} onChange={handleChange} style={styles.input} />
            </div>
             <div style={styles.col}>
              <label style={styles.label}>İşyeri</label>
              <input type="text" name="workstation" value={formData.workstation} onChange={handleChange} style={styles.input} placeholder="GM Büro" />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.col}>
              <label style={styles.label}>Okulu</label>
              <input type="text" name="schoolName" value={formData.schoolName} onChange={handleChange} style={styles.input} />
            </div>
            <div style={styles.col}>
              <label style={styles.label}>Bölümü</label>
              <input type="text" name="department" value={formData.department} onChange={handleChange} style={styles.input} />
            </div>
          </div>

          <div style={styles.row}>
             <div style={styles.col}>
              <label style={styles.label}>Staj Günleri</label>
              <select name="internshipDays" value={formData.internshipDays} onChange={handleChange} style={styles.select}>
                <option value="">Seçiniz...</option>
                <option value="Haftanın 5 Günü">Haftanın 5 Günü</option>
                <option value="Haftanın 3 Günü">Haftanın 3 Günü</option>
              </select>
            </div>
            <div style={styles.col}>
              <label style={styles.label}>Staj Türü</label>
              <select name="internshipType" value={formData.internshipType} onChange={handleChange} style={styles.select}>
                <option value="">Seçiniz...</option>
                <option value="Yaz Dönemi Stajı">Yaz Dönemi Stajı</option>
                <option value="Talentern">Talentern</option>
                <option value="Koza Projesi">Koza Projesi</option>
                <option value="Lise Stajı">Lise Stajı</option>
              </select>
            </div>
          </div>

          <hr style={styles.divider}/>
          <h4 style={styles.sectionTitle}>İletişim ve Sorumlular</h4>
          <div style={styles.row}>
            <div style={styles.col}>
              <label style={styles.label}>Sorumlu Kişi (Zorunlu)*</label>
              <input type="text" name="supervisor" value={formData.supervisor} onChange={handleChange} style={{...styles.input, borderLeft: '4px solid #dc3545'}} placeholder="Şirketteki Sorumlu" />
            </div>
            <div style={styles.col}>
              <label style={styles.label}>Sorumlu Okul Hocası</label>
              <input type="text" name="schoolMentorName" value={formData.schoolMentorName} onChange={handleChange} style={styles.input} />
            </div>
          </div>

          <div style={styles.row}>
             <div style={styles.col}>
              <label style={styles.label}>Acil Durum Kişisi</label>
              <input type="text" name="emergencyContactName" value={formData.emergencyContactName} onChange={handleChange} style={styles.input} />
            </div>
            <div style={styles.col}>
              <label style={styles.label}>Acil Durum Tel</label>
              <input type="text" name="emergencyContactPhone" value={formData.emergencyContactPhone} onChange={handleChange} style={styles.input} placeholder="555-..." />
            </div>
          </div>

          <div style={styles.footer}>
            <button type="button" onClick={onClose} style={styles.cancelBtn}>İptal</button>
            <button type="submit" style={styles.saveBtn}>KAYDET</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
  },
  modal: {
    backgroundColor: '#fff', width: '850px', maxHeight: '90vh', overflowY: 'auto',
    borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.2)', padding: '30px', fontFamily: 'Arial, sans-serif'
  },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '10px' },
  closeBtn: { background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#666' },
  sectionTitle: { fontSize: '15px', color: '#007bff', marginBottom: '15px', marginTop: '5px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' },
  row: { display: 'flex', gap: '20px', marginBottom: '15px', flexWrap: 'wrap' },
  col: { flex: 1, minWidth: '200px', display: 'flex', flexDirection: 'column' },
  label: { fontSize: '13px', fontWeight: 'bold', color: '#555', marginBottom: '5px' },
  input: { padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px' },
  select: { padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px', backgroundColor: 'white' },
  divider: { margin: '20px 0', border: '0', borderTop: '1px solid #eee' },
  footer: { display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' },
  cancelBtn: { padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  saveBtn: { padding: '10px 30px', backgroundColor: '#212529', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }
};

export default AddInternModal;