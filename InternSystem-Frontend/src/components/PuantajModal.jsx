import React, { useEffect, useState } from 'react';
import api from '../services/api';

// Gri: Boş -> Tıkla -> Yeşil (Tam Gün - 1 Puan)

// Yeşil -> Tıkla -> Turuncu (Yarım Gün - 0.5 Puan)

// Turuncu -> Tıkla -> Kırmızı (Gelmedi - 0 Puan)

// Kırmızı -> Tıkla -> Gri (Sil)

const PuantajModal = ({ internId, onClose }) => {
  const [daysInMonth, setDaysInMonth] = useState([]);
  const [attendanceMap, setAttendanceMap] = useState({}); 
  const [currentDate, setCurrentDate] = useState(new Date()); 

  useEffect(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysCount = new Date(year, month + 1, 0).getDate(); 
    
    const daysArray = [];
    for (let i = 1; i <= daysCount; i++) {
      daysArray.push(new Date(year, month, i));
    }
    setDaysInMonth(daysArray);
    
    fetchAttendance(); 
  }, [currentDate, internId]);

  const fetchAttendance = async () => {
    try {
      const response = await api.get(`/Timesheet/intern/${internId}`);
      const incomingData = response.data;
      
      const currentMonthRecord = incomingData.find(record => 
          record.periodMonth === (currentDate.getMonth() + 1) && 
          record.periodYear === currentDate.getFullYear()
      );

      const newMap = {};
      if (currentMonthRecord && currentMonthRecord.days) {
          currentMonthRecord.days.forEach(d => {
            const dayNum = new Date(d.date).getDate();
            newMap[dayNum] = d.calculatedDayScore; 
          });
      }
      setAttendanceMap(newMap);

    } catch (error) {
      console.error("Veri hatası:", error);
    }
  };

  const handleDayClick = async (date) => {
    const dayNumber = date.getDate();
    const currentScore = attendanceMap[dayNumber];

    let nextScore = 1;          // Varsayılan: Tam Gün
    let nextIsPresent = true;   // Varsayılan: Geldi
    let desc = "Tam Gün";
    let confirmMsg = "TAM GÜN (Yeşil - 1 Puan) olarak işaretlensin mi?";

    if (currentScore === 1) {
        // Tam'dan -> Yarıma geçme
        nextScore = 0.5;
        nextIsPresent = true;
        desc = "Yarım Gün";
        confirmMsg = "YARIM GÜN (Turuncu - 0.5 Puan) olarak değiştirilsin mi?";
    } 
    else if (currentScore === 0.5) {
        // Yarım'dan -> Yoka geçme
        nextScore = 0;
        nextIsPresent = false;
        desc = "Gelmedi";
        confirmMsg = "GELMEDİ (Kırmızı - 0 Puan) olarak değiştirilsin mi?";
    }
    else if (currentScore === 0) {
        // Yoktan -> Başa dön veya Tam'a
        nextScore = 1;
        nextIsPresent = true;
        desc = "Tam Gün";
        confirmMsg = "Tekrar TAM GÜN (Yeşil) yapılsın mı?";
    }

    const confirm = window.confirm(`${date.toLocaleDateString()} tarihi için:\n${confirmMsg}`);
    if (!confirm) return;

    // Saat farkı ayarı
    const localDate = new Date(date.getTime() - (date.getTimezoneOffset() * 60000)).toISOString();

    try {
      await api.post('/Timesheet', {
        internId: internId,
        date: localDate, 
        isPresent: nextIsPresent, 
        description: desc,
        customScore: nextScore
      });
      
      setAttendanceMap(prev => ({
          ...prev,
          [dayNumber]: nextScore
      }));
      
    } catch (error) {
      console.error("Hata:", error);
      alert("İşlem Başarısız!");
    }
  };

  const monthNames = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
            <h3>📅 Puantaj Girişi</h3>
            <button onClick={onClose} style={styles.closeBtn}>X</button>
        </div>
        <div style={{textAlign: 'center', marginBottom: '15px', fontSize: '18px'}}>
            <b>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</b>
        </div>
        
        <div style={styles.grid}>
          {daysInMonth.map((date) => {
             const dayNumber = date.getDate();
             const score = attendanceMap[dayNumber]; 

             // Renk Belirleme
             let bgColor = '#f8f9fa'; // Varsayılan: Gri
             let textColor = 'black';
             
             if (score === 1) {
                 bgColor = '#28a745'; // YEŞİL (Tam)
                 textColor = 'white';
             } else if (score === 0.5) {
                 bgColor = '#fd7e14'; // TURUNCU (Yarım)
                 textColor = 'white';
             } else if (score === 0) {
                 bgColor = '#dc3545'; // KIRMIZI (Yok)
                 textColor = 'white';
             }

             return (
              <div 
                key={date.toString()} 
                style={{
                  ...styles.dayBox,
                  backgroundColor: bgColor,
                  color: textColor,
                  fontWeight: 'bold'
                }}
                onClick={() => handleDayClick(date)}
              >
                {dayNumber}
                {score === 0.5 && <div style={{fontSize:'8px'}}>1/2</div>}
              </div>
             );
          })}
        </div>
        <div style={{marginTop: '20px', display: 'flex', gap: '15px', justifyContent: 'center', fontSize: '12px'}}>
            <div style={{display: 'flex', alignItems: 'center'}}><div style={{width: 12, height: 12, backgroundColor: '#28a745', marginRight: 5}}></div> Tam (1)</div>
            <div style={{display: 'flex', alignItems: 'center'}}><div style={{width: 12, height: 12, backgroundColor: '#fd7e14', marginRight: 5}}></div> Yarım (0.5)</div>
            <div style={{display: 'flex', alignItems: 'center'}}><div style={{width: 12, height: 12, backgroundColor: '#dc3545', marginRight: 5}}></div> Yok (0)</div>
        </div>

      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
    backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
  },
  modal: {
    backgroundColor: 'white', padding: '25px', borderRadius: '10px', width: '500px', maxHeight: '90vh', overflowY: 'auto',
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
  },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  closeBtn: { background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', fontWeight: 'bold' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px' },
  dayBox: {
    padding: '10px', border: '1px solid #ddd', borderRadius: '5px', textAlign: 'center', 
    cursor: 'pointer', userSelect: 'none', height: '50px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'
  }
};

export default PuantajModal;