import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

import AddInternModal from '../components/AddInternModal';
import PuantajModal from '../components/PuantajModal'; 
import LeaveFormModal from '../components/LeaveFormModal';
import LeaveApprovalModal from '../components/LeaveApprovalModal';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('list');
  const [interns, setInterns] = useState([]);
  const [leaveRequests, setLeaveRequests] = useState([]);
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false); 
  const [internToEdit, setInternToEdit] = useState(null); 
  const [selectedInternId, setSelectedInternId] = useState(null);
  const [leaveIntern, setLeaveIntern] = useState(null); 
  const [selectedRequest, setSelectedRequest] = useState(null); 

  const [reportDate, setReportDate] = useState({ month: new Date().getMonth() + 1, year: new Date().getFullYear() });

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user')) || { username: 'Yönetici' };

  const fetchInterns = async () => {
    try {
      const response = await api.get('/Intern');
      setInterns(response.data);
    } catch (error) { console.error("Stajyer hatası:", error); }
  };

  const fetchLeaveRequests = async () => {
    try {
      const response = await api.get('/Leave'); 
      setLeaveRequests(response.data);
    } catch(e) { console.error("İzin hatası:", e); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Silmek istediğinize emin misiniz?")) {
      try { await api.delete(`/Intern/${id}`); fetchInterns(); } catch (error) { alert("Silinemedi!"); }
    }
  };
  
  const handleDownloadReport = async () => {
    try {
      const response = await api.get(`/Report/export-timesheets/${reportDate.month}/${reportDate.year}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Puantaj_${reportDate.month}_${reportDate.year}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) { alert("Rapor indirilemedi."); }
  };

  const handleEditClick = (intern) => { setInternToEdit(intern); setIsAddModalOpen(true); };
  const handleModalClose = () => { setIsAddModalOpen(false); setInternToEdit(null); };
  const handleLogout = () => { localStorage.removeItem('user'); navigate('/'); };

  useEffect(() => {
    fetchInterns();
    fetchLeaveRequests();
  }, []); 

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <h2 style={{ color: 'white', textAlign: 'center', fontSize: '24px', letterSpacing: '2px' }}>MELO</h2>
        <ul style={styles.menuList}>
          <li style={{...styles.menuItem, backgroundColor: activeTab === 'list' ? '#495057' : 'transparent'}} onClick={() => setActiveTab('list')}>👥 Stajyer Listesi</li>
          <li style={{...styles.menuItem, backgroundColor: activeTab === 'izinler' ? '#495057' : 'transparent'}} onClick={() => setActiveTab('izinler')}>📝 İzin Onayları</li>
          <li style={{...styles.menuItem, backgroundColor: activeTab === 'report' ? '#495057' : 'transparent'}} onClick={() => setActiveTab('report')}>📊 Raporlar</li>
          <li style={{...styles.menuItem, marginTop: 'auto', color: '#ff6b6b'}} onClick={handleLogout}>Çıkış Yap</li>
        </ul>
      </div>

      <div style={styles.mainContent}>
        <div style={styles.header}><h2>Hoşgeldin, {user.username}</h2></div>
        <div style={styles.contentArea}>
          
          {activeTab === 'list' && (
            <>
              <h3>Stajyer Listesi</h3>
              <button style={styles.addButton} onClick={() => setIsAddModalOpen(true)}>+ Yeni Stajyer Ekle</button>
              <table style={styles.table}>
                <thead>
                  <tr style={{ backgroundColor: '#007bff', color: 'white' }}>
                    <th style={styles.th}>Ad Soyad</th>
                    <th style={styles.th}>TC No</th>
                    <th style={styles.th}>Departman</th>
                    <th style={styles.th}>İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  {interns.map((intern) => (
                    <tr key={intern.id} style={{ borderBottom: '1px solid #ccc' }}>
                      <td style={styles.td}>{intern.fullName}</td>
                      <td style={styles.td}>{intern.tcNo}</td>
                      <td style={styles.td}>{intern.department || intern.internDepartment}</td>
                      <td style={styles.td}>
                        <div style={{display: 'flex', gap: '5px'}}>
                          <button style={styles.actionBtn} onClick={() => handleEditClick(intern)}>📝 Detay</button>
                          
                          <button style={{...styles.actionBtn, backgroundColor: '#17a2b8'}} onClick={() => setSelectedInternId(intern.id)}>📅 Puantaj</button>
                          
                          <button style={{...styles.actionBtn, backgroundColor: '#6f42c1'}} onClick={() => setLeaveIntern(intern)}>✈️ İzin Ekle</button>
                          <button style={{...styles.actionBtn, backgroundColor: '#dc3545'}} onClick={() => handleDelete(intern.id)}>🗑️ Sil</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
          {activeTab === 'izinler' && (
            <>
              <h3>📝 Bekleyen İzin Talepleri</h3>
              <table style={styles.table}>
                <thead>
                  <tr style={{backgroundColor: '#6c757d', color: 'white'}}>
                    <th style={styles.th}>Stajyer</th>
                    <th style={styles.th}>Tür</th>
                    <th style={styles.th}>Tarihler</th>
                    <th style={styles.th}>Durum</th>
                    <th style={styles.th}>İşlem</th>
                  </tr>
                </thead>
                <tbody>
                  {leaveRequests.map(req => (
                    <tr key={req.id}>
                        <td style={styles.td}>{req.intern?.fullName}</td>
                        <td style={styles.td}>{req.leaveType}</td>
                        <td style={styles.td}>{new Date(req.startDate).toLocaleDateString()}</td>
                        <td style={styles.td}>{req.status}</td>
                        <td style={styles.td}>
                          <button style={{...styles.actionBtn, backgroundColor: '#007bff'}} onClick={() => setSelectedRequest(req)}>🔍 İncele</button>
                        </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
          {activeTab === 'report' && (
            <div style={{textAlign: 'center', padding: '40px'}}>
              <h3>📊 Aylık Puantaj Raporu İndir</h3>
              <div style={{margin: '20px 0', display: 'flex', gap: '10px', justifyContent: 'center'}}>
                <select style={styles.select} value={reportDate.month} onChange={(e) => setReportDate({...reportDate, month: e.target.value})}>
                    {[...Array(12)].map((_, i) => <option key={i+1} value={i+1}>{i+1}. Ay</option>)}
                </select>
                <select style={styles.select} value={reportDate.year} onChange={(e) => setReportDate({...reportDate, year: e.target.value})}>
                    <option value="2025">2025</option>
                    <option value="2026">2026</option>
                </select>
                <button style={styles.addButton} onClick={handleDownloadReport}>📥 Excel İndir</button>
              </div>
            </div>
          )}

        </div>
      </div>

      {isAddModalOpen && <AddInternModal onClose={handleModalClose} onSuccess={fetchInterns} internToEdit={internToEdit} />}
      {selectedInternId && <PuantajModal internId={selectedInternId} onClose={() => setSelectedInternId(null)} />}
      {leaveIntern && <LeaveFormModal intern={leaveIntern} onClose={() => setLeaveIntern(null)} />}
      {selectedRequest && <LeaveApprovalModal request={selectedRequest} onClose={() => setSelectedRequest(null)} onSuccess={fetchLeaveRequests} />}
    </div>
  );
};

const styles = {
  container: { display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif' },
  sidebar: { width: '250px', backgroundColor: '#343a40', color: 'white', display: 'flex', flexDirection: 'column', padding: '20px' },
  menuList: { listStyle: 'none', padding: 0, marginTop: '20px', flexGrow: 1, display: 'flex', flexDirection: 'column' },
  menuItem: { padding: '15px', cursor: 'pointer', borderBottom: '1px solid #495057', fontSize: '16px' },
  mainContent: { flex: 1, backgroundColor: '#f8f9fa', display: 'flex', flexDirection: 'column' },
  header: { padding: '20px', backgroundColor: 'white', borderBottom: '1px solid #ddd' },
  contentArea: { padding: '30px', overflowY: 'auto' },
  addButton: { padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginBottom: '15px' },
  table: { width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
  th: { padding: '12px', textAlign: 'left' },
  td: { padding: '12px', textAlign: 'left' },
  actionBtn: { padding: '5px 10px', margin: '0 2px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer', fontSize: '12px' },
  select: { padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '16px' }
};

export default Dashboard;