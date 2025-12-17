import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Calendar, Book, Clock, ChevronRight, User, GraduationCap, 
  Info, MapPin, ChevronDown, ChevronUp, FileText, Lock, 
  Unlock, Edit, Save, Plus, Trash2, X, CheckCircle, List, Type,
  Loader2, Cloud, Database, Wifi, WifiOff, Filter, Layers, PenTool
} from 'lucide-react';

// --- TYPE DEFINITIONS (MongoDB Compatible) ---

type TextRange = {
  _id?: string;
  part: string;
  startPage: string;
  endPage: string;
  startText: string;
  endText: string;
};

type ContentDetail = {
  title: string;
  items?: string[];
  textRanges?: TextRange[];
};

type ScheduleItem = {
  _id: string;
  date: string; // YYYY-MM-DD
  displayDate: string; // DD/MM/YYYY
  morningSubject: string;
  morningDetail?: ContentDetail;
  afternoonSubject?: string;
  eveningSubject: string;
  eveningDetail?: ContentDetail;
  roundNum: number;
};

type Round = {
  _id: string;
  title: string;
  status: 'active' | 'upcoming' | 'completed';
  description: string;
  schedule: ScheduleItem[];
};

type GradeLevel = {
  _id: string;
  title: string;
  subtitle: string;
  description: string;
  rounds: Round[];
};

// --- INITIAL DATA (SEED DATA) ---
const INITIAL_DATA: GradeLevel[] = [
  {
    _id: 'pt1-2',
    title: 'ประโยค ๑-๒',
    subtitle: 'ชั้นต้น (Beginner)',
    description: 'วิชาที่สอบ: บาลีไวยากรณ์ และ แปลมคธเป็นไทย',
    rounds: [
      {
        _id: 'r0',
        title: 'อบรมรอบที่ 0',
        status: 'upcoming',
        description: 'ปูพื้นฐานบาลีไวยากรณ์และหลักการแปล',
        schedule: []
      },
      {
        _id: 'r1',
        title: 'อบรมรอบที่ 1',
        status: 'upcoming',
        description: 'ติวเข้มก่อนสอบสนามหลวงรอบแรก',
        schedule: []
      },
      {
        _id: 'r2',
        title: 'อบรมรอบที่ 2',
        status: 'upcoming',
        description: 'ทบทวนและเก็งข้อสอบโค้งสุดท้าย',
        schedule: []
      }
    ]
  },
  {
    _id: 'pt3',
    title: 'ประโยค ปธ.๓',
    subtitle: 'ชั้นกลาง (Intermediate)',
    description: 'วิชาที่สอบ: แปลมคธเป็นไทย และ สัมพันธ์ไทย',
    rounds: [
      {
        _id: 'r0',
        title: 'อบรมรอบที่ 0',
        status: 'active',
        description: 'เตรียมความพร้อม ตารางอบรมเข้มข้น 7 วัน (18-24 ธ.ค. 2568)',
        schedule: [
          {
            _id: 's1',
            date: '2025-12-18',
            displayDate: '18/12/2568',
            roundNum: 0,
            morningSubject: 'แปลเก็งที่ 1',
            morningDetail: {
              title: 'เนื้อหาเก็งบทที่ 1',
              textRanges: [
                { _id: 't1_1', part: '5', startPage: '4', endPage: '5', startText: 'ตตฺถ อภิกฺกนฺตวณฺณา', endText: 'ทุกฺขเมว อาวหตีติ.' },
                { _id: 't1_2', part: '5', startPage: '6', endPage: '7', startText: 'อายสฺมา หิ มหากสฺสโป', endText: 'อาคตมฺหิ ภนฺเตติ.' },
                { _id: 't1_3', part: '5', startPage: '8', endPage: '9', startText: 'หิโยปิ ปเรปิ ตยาเวต', endText: 'อิธโลกปรโลกสุขาวหนโต สุโขติ.' }
              ]
            },
            eveningSubject: 'สัมพันธ์เก็งที่ 1 / ทบทวนหลักการแปลเบื้องต้น',
            eveningDetail: { 
              title: 'เนื้อหาสัมพันธ์เก็งที่ 1 (เนื้อหาเดียวกับแปล)',
               textRanges: [
                { _id: 't1_1_ev', part: '5', startPage: '4', endPage: '5', startText: 'ตตฺถ อภิกฺกนฺตวณฺณา', endText: 'ทุกฺขเมว อาวหตีติ.' },
                { _id: 't1_2_ev', part: '5', startPage: '6', endPage: '7', startText: 'อายสฺมา หิ มหากสฺสโป', endText: 'อาคตมฺหิ ภนฺเตติ.' },
                { _id: 't1_3_ev', part: '5', startPage: '8', endPage: '9', startText: 'หิโยปิ ปเรปิ ตยาเวต', endText: 'อิธโลกปรโลกสุขาวหนโต สุโขติ.' }
              ]
            }
          },
          {
            _id: 's2',
            date: '2025-12-19',
            displayDate: '19/12/2568',
            roundNum: 0,
            morningSubject: 'แปลเก็งที่ 2',
            morningDetail: {
              title: 'เนื้อหาเก็งบทที่ 2',
              textRanges: [
                { _id: 't2_1', part: '5', startPage: '10', endPage: '12', startText: 'อถสฺส ทวารโกฏฺฐเก', endText: 'ขมาเปตฺวา มหาเสฏฺฐี ขมาเปสิ.' },
                { _id: 't2_2', part: '5', startPage: '14', endPage: '16', startText: 'โส กิร ยงฺกิญฺจิ', endText: 'ภนฺเตติ. สตฺถา อธิวาเสสิ.' },
                { _id: 't2_3', part: '5', startPage: '16', endPage: '18', startText: 'โสปิ คามํ ปวิสิตฺวา', endText: 'โอกาปิ อาจินฺนติ.' }
              ]
            },
            eveningSubject: 'สัมพันธ์เก็งที่ 2',
            eveningDetail: { 
              title: 'เนื้อหาสัมพันธ์เก็งที่ 2 (เนื้อหาเดียวกับแปล)',
              textRanges: [
                { _id: 't2_1_ev', part: '5', startPage: '10', endPage: '12', startText: 'อถสฺส ทวารโกฏฺฐเก', endText: 'ขมาเปตฺวา มหาเสฏฺฐี ขมาเปสิ.' },
                { _id: 't2_2_ev', part: '5', startPage: '14', endPage: '16', startText: 'โส กิร ยงฺกิญฺจิ', endText: 'ภนฺเตติ. สตฺถา อธิวาเสสิ.' },
                { _id: 't2_3_ev', part: '5', startPage: '16', endPage: '18', startText: 'โสปิ คามํ ปวิสิตฺวา', endText: 'โอกาปิ อาจินฺนติ.' }
              ]
            }
          },
          {
            _id: 's3',
            date: '2025-12-20',
            displayDate: '20/12/2568',
            roundNum: 0,
            morningSubject: 'แปลเก็งที่ 3',
            morningDetail: {
              title: 'เนื้อหาเก็งบทที่ 3',
              textRanges: [
                { _id: 't3_1', part: '5', startPage: '19', endPage: '20', startText: 'ตสฺส กิร วาณิชสฺส', endText: 'วาณิชสฺส อาโรเจสิ.' },
                { _id: 't3_2', part: '5', startPage: '21', endPage: '22', startText: 'วาณิโช " อธาปิ', endText: 'อาคนฺตฺวา ตสฺสา อาโรเจสิ.' },
                { _id: 't3_3', part: '5', startPage: '23', endPage: '24', startText: 'เสฏฺฐิธีตา อตฺตนา', endText: 'ขมาเปตฺวา เอกมนฺตํ นิสีทีสุ.' }
              ]
            },
            eveningSubject: 'ไวยากรณ์',
            eveningDetail: {
              title: 'เนื้อหาไวยากรณ์ ครั้งที่ 1',
              items: [
                'ปัญหาเฉลยบาลีไวยากรณ์ 2556-2557',
                'ปัญหาเฉลยบาลีไวยากรณ์ 2558-2559',
                'การแจกวิภัตตินามสำหรับประโยค ป.ธ.๓'
              ]
            }
          },
          {
            _id: 's4',
            date: '2025-12-21',
            displayDate: '21/12/2568',
            roundNum: 0,
            morningSubject: 'แปลเก็งที่ 4',
            morningDetail: {
              title: 'เนื้อหาเก็งบทที่ 4',
              textRanges: [
                { _id: 't4_1', part: '5', startPage: '25', endPage: '26', startText: 'อถ เนสํ สตฺถา', endText: 'ขจิตฺวา อนุโต จีนิสุ.' },
                { _id: 't4_2', part: '5', startPage: '27', endPage: '28', startText: 'พหิมุเข ปน', endText: 'โสตาปตฺติผลํ ปตฺตาติ.' },
                { _id: 't4_3', part: '5', startPage: '29', endPage: '30', startText: 'โส กิร เอกทิวสํ', endText: 'คณฺหถ นนฺติ อาห.' }
              ]
            },
            eveningSubject: 'ไวยากรณ์',
            eveningDetail: {
              title: 'เนื้อหาไวยากรณ์ ครั้งที่ 2',
              items: [
                'ปัญหาเฉลยบาลีไวยากรณ์ 2556-2558',
                'ปัญหาเฉลยบาลีไวยากรณ์ 2558-2560',
                'วิภัตติอาขยาตและกิริยากิตก์สำหรับประโยค ป.ธ.๓'
              ]
            }
          },
          {
            _id: 's5',
            date: '2025-12-22',
            displayDate: '22/12/2568',
            roundNum: 0,
            morningSubject: 'แปลเก็งที่ 5',
            morningDetail: {
              title: 'เนื้อหาเก็งบทที่ 5',
              textRanges: [
                { _id: 't5_1', part: '5', startPage: '31', endPage: '32', startText: 'อเถโก กุมารโก', endText: 'โส มณึ คณฺหาตีติ.' },
                { _id: 't5_2', part: '5', startPage: '32', endPage: '34', startText: 'โส กิร เถโร เอกสฺส', endText: 'อุตฺตานตฺตุกเมววติ.' },
                { _id: 't5_3', part: '5', startPage: '35', endPage: '36', startText: 'สตฺถาริ กิร เชตวเน', endText: 'เลณทฺวารํ ปิทหิ.' }
              ]
            },
            eveningSubject: 'บุรพภาค',
            eveningDetail: {
              title: 'ฝึกทำข้อสอบบุรพภาค',
              items: ['การเขียนเรียงความแก้กระทู้ธรรม', 'ธรรมศึกษาและพุทธศาสนสุภาษิต']
            }
          },
          {
            _id: 's6',
            date: '2025-12-23',
            displayDate: '23/12/2568',
            roundNum: 0,
            morningSubject: 'แปลเก็งที่ 6',
            morningDetail: {
               title: 'เนื้อหาเก็งบทที่ 6',
               textRanges: [
                { _id: 't6_1', part: '5', startPage: '36', endPage: '38', startText: 'เนวาสิกา ภิกฺขู', endText: 'ตตฺเถว กาลมกาสิ.' },
                { _id: 't6_2', part: '5', startPage: '39', endPage: '40', startText: 'สา ตสฺส กมฺมสฺส', endText: 'ธมฺมเทสนา อโหสิติ.' },
                { _id: 't6_3', part: '5', startPage: '41', endPage: '43', startText: 'โส กิร "อยํ มม', endText: 'เสสํ ปริสมฺปิสฺสเมวาติ.' }
               ]
            },
            eveningSubject: 'สัมพันธ์เก็งที่ 6',
            eveningDetail: {
              title: 'เนื้อหาสัมพันธ์เก็งที่ 6 (เนื้อหาเดียวกับแปล)',
              textRanges: [
                 { _id: 't6_1_ev', part: '5', startPage: '36', endPage: '38', startText: 'เนวาสิกา ภิกฺขู', endText: 'ตตฺเถว กาลมกาสิ.' },
                 { _id: 't6_2_ev', part: '5', startPage: '39', endPage: '40', startText: 'สา ตสฺส กมฺมสฺส', endText: 'ธมฺมเทสนา อโหสิติ.' },
                 { _id: 't6_3_ev', part: '5', startPage: '41', endPage: '43', startText: 'โส กิร "อยํ มม', endText: 'เสสํ ปริสมฺปิสฺสเมวาติ.' }
              ]
            }
          },
           {
            _id: 's7',
            date: '2025-12-24',
            displayDate: '24/12/2568',
            roundNum: 0,
            morningSubject: 'แปลเก็งที่ 7',
            morningDetail: {
               title: 'เนื้อหาเก็งบทที่ 7',
               textRanges: [
                { _id: 't7_1', part: '5', startPage: '46', endPage: '48', startText: 'เอกสฺมึ หิ ทิวเส สตฺถา', endText: 'ทิฏฺฐ ภูภาวํ ญตฺวา อนุตฺรธายิ.' },
                { _id: 't7_2', part: '5', startPage: '49', endPage: '50', startText: 'อิตโร ตํ ภิกฺขุํ อตฺตโน', endText: 'ญตฺวา เถโร นิสีทิ.' },
                { _id: 't7_3', part: '5', startPage: '51', endPage: '52', startText: 'ปุน ราชา ตํ สพฺพญฺญู ฐาเนสุ', endText: 'รูปี ตกฺกสิลาลํ วิย.' }
               ]
            },
            eveningSubject: 'สัมพันธ์เก็งที่ 7',
            eveningDetail: {
              title: 'เนื้อหาสัมพันธ์เก็งที่ 7 (เนื้อหาเดียวกับแปล)',
              textRanges: [
                { _id: 't7_1_ev', part: '5', startPage: '46', endPage: '48', startText: 'เอกสฺมึ หิ ทิวเส สตฺถา', endText: 'ทิฏฺฐ ภูภาวํ ญตฺวา อนุตฺรธายิ.' },
                { _id: 't7_2_ev', part: '5', startPage: '49', endPage: '50', startText: 'อิตโร ตํ ภิกฺขุํ อตฺตโน', endText: 'ญตฺวา เถโร นิสีทิ.' },
                { _id: 't7_3_ev', part: '5', startPage: '51', endPage: '52', startText: 'ปุน ราชา ตํ สพฺพญฺญู ฐาเนสุ', endText: 'รูปี ตกฺกสิลาลํ วิย.' }
              ]
            }
          }
        ]
      },
      {
        _id: 'r1',
        title: 'อบรมรอบที่ 1',
        status: 'upcoming',
        description: 'รอบเก็บตกและทบทวน',
        schedule: []
      },
      {
        _id: 'r2',
        title: 'อบรมรอบที่ 2',
        status: 'upcoming',
        description: 'รอบโค้งสุดท้ายก่อนสอบ',
        schedule: []
      }
    ]
  },
  {
    _id: 'pt4',
    title: 'ประโยค ปธ.๔',
    subtitle: 'ชั้นสูง (Advanced)',
    description: 'วิชาที่สอบ: แปลไทยเป็นมคธ (กลับ) และ แปลมคธเป็นไทย',
    rounds: [
      {
        _id: 'r0',
        title: 'อบรมรอบที่ 0',
        status: 'upcoming',
        description: 'เตรียมความพร้อมวิชากลับ',
        schedule: []
      },
      {
        _id: 'r1',
        title: 'อบรมรอบที่ 1',
        status: 'upcoming',
        description: 'ฝึกแปลและกลับแบบเข้มข้น',
        schedule: []
      },
      {
        _id: 'r2',
        title: 'อบรมรอบที่ 2',
        status: 'upcoming',
        description: 'เก็งข้อสอบและเทคนิคการแปล',
        schedule: []
      }
    ]
  }
];

// --- SUBJECT CONFIGURATION ---
type SubjectTabConfig = {
  id: string;
  label: string;
  icon: any;
  // Logic to determine what to show
  source?: 'morning' | 'evening'; 
  keyword?: string; // Must contain this keyword
  excludeKeyword?: string; // Must NOT contain this keyword
  colorClass: string;
};

const SUBJECT_CONFIGS: Record<string, SubjectTabConfig[]> = {
  'pt1-2': [
    { id: 'all', label: 'ตารางรวมทุกวิชา', icon: Layers, colorClass: 'bg-gray-600' },
    { id: 'grammar', label: 'วิชาไวยากรณ์', icon: Book, source: 'morning', colorClass: 'bg-amber-500' }, // Assuming Grammar in morning for PT1-2 usually, but structure maps M/E. Let's assume standard Mapping Morning=Subj1
    { id: 'translate', label: 'วิชาแปล', icon: FileText, source: 'evening', colorClass: 'bg-indigo-500' } 
  ],
  'pt3': [
    { id: 'all', label: 'ตารางรวมทุกวิชา', icon: Layers, colorClass: 'bg-gray-600' },
    { id: 'translate', label: 'วิชาแปล (เก็งแปล)', icon: Book, source: 'morning', colorClass: 'bg-amber-500' },
    { id: 'relation', label: 'วิชาสัมพันธ์/ไวยากรณ์', icon: FileText, source: 'evening', excludeKeyword: 'บุรพภาค', colorClass: 'bg-indigo-500' },
    { id: 'burapaphak', label: 'วิชาบุรพภาค', icon: GraduationCap, source: 'evening', keyword: 'บุรพภาค', colorClass: 'bg-teal-600' }
  ],
  'pt4': [
    { id: 'all', label: 'ตารางรวมทุกวิชา', icon: Layers, colorClass: 'bg-gray-600' },
    { id: 'translate_thai', label: 'วิชาแปล (มคธ-ไทย)', icon: Book, source: 'morning', colorClass: 'bg-amber-500' },
    { id: 'translate_pali', label: 'วิชากลับ (ไทย-มคธ)', icon: PenTool, source: 'evening', colorClass: 'bg-rose-500' }
  ]
};

// --- SERVICE LAYER ARCHITECTURE (MongoDB Interface) ---
const API_CONFIG = {
  USE_REAL_SERVER: false, 
  API_URL: 'https://api.your-domain.com/v1/schedules',
};

const scheduleService = {
  async getGrades(): Promise<GradeLevel[]> {
    if (API_CONFIG.USE_REAL_SERVER) {
      const response = await fetch(API_CONFIG.API_URL);
      return await response.json();
    } else {
      return new Promise((resolve) => {
        setTimeout(() => {
          const savedData = localStorage.getItem('pali_schedule_mongodb_v2');
          if (savedData) {
            resolve(JSON.parse(savedData));
          } else {
            resolve(INITIAL_DATA);
          }
        }, 800);
      });
    }
  },

  async saveGrades(data: GradeLevel[]): Promise<void> {
    if (API_CONFIG.USE_REAL_SERVER) {
      await fetch(API_CONFIG.API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
    } else {
      return new Promise((resolve) => {
        setTimeout(() => {
          localStorage.setItem('pali_schedule_mongodb_v2', JSON.stringify(data));
          resolve();
        }, 1000);
      });
    }
  }
};

// --- HELPER FUNCTIONS ---
const formatDate = (dateString: string): string => {
  const parts = dateString.split('-');
  if (parts.length !== 3) return dateString;
  const year = parseInt(parts[0]) + 543;
  return `${parts[2]}/${parts[1]}/${year}`;
};

// --- COMPONENTS ---

const DetailRow = ({ detail }: { detail: ContentDetail }) => {
  if (!detail) return null;

  return (
    <div className="bg-gray-50 p-4 rounded-lg mt-2 border border-gray-100 text-sm">
      <h5 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
        <Book size={14} className="text-orange-500" />
        {detail.title}
      </h5>
      
      {detail.items && detail.items.length > 0 && (
        <ul className="list-disc list-inside space-y-1 text-gray-600 ml-2 mb-3">
          {detail.items.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      )}

      {detail.textRanges && detail.textRanges.length > 0 && (
        <div className="overflow-x-auto mt-2 bg-white rounded border border-gray-200">
          <table className="w-full text-left text-xs md:text-sm">
            <thead>
              <tr className="bg-gray-100 text-gray-600 border-b border-gray-200">
                <th className="p-2 w-16 text-center">ภาค</th>
                <th className="p-2 w-20 text-center">หน้า</th>
                <th className="p-2">ข้อความเริ่ม - จบ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {detail.textRanges.map((range, idx) => (
                <tr key={idx} className="bg-white hover:bg-gray-50">
                  <td className="p-2 text-center font-medium text-gray-500">{range.part}</td>
                  <td className="p-2 text-center text-gray-500">{range.startPage} - {range.endPage}</td>
                  <td className="p-2">
                     <div className="font-mono text-orange-800 mb-1">เริ่ม: {range.startText}</div>
                     <div className="font-mono text-orange-800">จบ: {range.endText}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// --- EDITOR COMPONENTS ---
// ... (Previous Editor Components remain the same, ommitted for brevity if no changes, but including full file for xml)
const TextRangeEditor = ({ ranges, onChange }: { ranges: TextRange[], onChange: (r: TextRange[]) => void }) => {
  const addRange = () => {
    const newId = Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2);
    onChange([...ranges, { _id: newId, part: '', startPage: '', endPage: '', startText: '', endText: '' }]);
  };

  const updateRange = (index: number, field: keyof TextRange, value: string) => {
    const newRanges = [...ranges];
    newRanges[index] = { ...newRanges[index], [field]: value };
    onChange(newRanges);
  };

  const removeRange = (index: number) => {
    onChange(ranges.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3 mt-2">
      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">รายละเอียดเก็ง (Text Ranges)</div>
      {ranges.map((range, idx) => (
        <div key={idx} className="bg-white p-3 rounded border border-gray-200 shadow-sm relative group">
          <button onClick={() => removeRange(idx)} className="absolute top-2 right-2 text-gray-300 hover:text-red-500"><X size={16} /></button>
          <div className="grid grid-cols-3 gap-2 mb-2">
             <input placeholder="ภาคที่" className="p-1 border rounded text-sm" value={range.part} onChange={e => updateRange(idx, 'part', e.target.value)} />
             <input placeholder="หน้าเริ่ม" className="p-1 border rounded text-sm" value={range.startPage} onChange={e => updateRange(idx, 'startPage', e.target.value)} />
             <input placeholder="หน้าจบ" className="p-1 border rounded text-sm" value={range.endPage} onChange={e => updateRange(idx, 'endPage', e.target.value)} />
          </div>
          <div className="space-y-2">
             <input placeholder="ข้อความเริ่ม..." className="w-full p-1 border rounded text-sm font-mono text-orange-800" value={range.startText} onChange={e => updateRange(idx, 'startText', e.target.value)} />
             <input placeholder="ข้อความจบ..." className="w-full p-1 border rounded text-sm font-mono text-orange-800" value={range.endText} onChange={e => updateRange(idx, 'endText', e.target.value)} />
          </div>
        </div>
      ))}
      <button onClick={addRange} className="w-full py-2 border-2 border-dashed border-gray-300 rounded text-gray-400 hover:border-orange-300 hover:text-orange-500 text-sm flex justify-center items-center gap-2">
        <Plus size={14} /> เพิ่มช่วงข้อความ
      </button>
    </div>
  );
};

const ItemsEditor = ({ items, onChange }: { items: string[], onChange: (i: string[]) => void }) => {
   const addItem = () => onChange([...items, '']);
   const updateItem = (index: number, value: string) => { const newItems = [...items]; newItems[index] = value; onChange(newItems); };
   const removeItem = (index: number) => onChange(items.filter((_, i) => i !== index));

   return (
    <div className="space-y-2 mt-2">
      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">หัวข้อย่อย (Items)</div>
      {items.map((item, idx) => (
        <div key={idx} className="flex gap-2">
          <input value={item} onChange={e => updateItem(idx, e.target.value)} className="flex-1 p-2 border border-gray-200 rounded text-sm" placeholder="รายละเอียด..." />
          <button onClick={() => removeItem(idx)} className="text-gray-400 hover:text-red-500"><Trash2 size={16} /></button>
        </div>
      ))}
      <button onClick={addItem} className="text-xs text-blue-600 hover:underline flex items-center gap-1 mt-1"><Plus size={12} /> เพิ่มหัวข้อ</button>
    </div>
   );
};

const EditScheduleModal = ({ item, onSave, onClose, onDelete, isSaving }: { item: ScheduleItem | null, onSave: (item: ScheduleItem) => void, onClose: () => void, onDelete: (id: string) => void, isSaving: boolean }) => {
  const [formData, setFormData] = useState<ScheduleItem>(
    item || { _id: Math.random().toString(36).substr(2, 9), date: new Date().toISOString().split('T')[0], displayDate: '', morningSubject: '', eveningSubject: '', roundNum: 0, morningDetail: { title: '', textRanges: [], items: [] }, eveningDetail: { title: '', textRanges: [], items: [] } }
  );
  const [activeTab, setActiveTab] = useState<'morning' | 'evening'>('morning');

  useEffect(() => { setFormData(prev => ({ ...prev, displayDate: formatDate(prev.date) })); }, [formData.date]);

  const updateDetail = (period: 'morning' | 'evening', field: keyof ContentDetail, value: any) => {
    const detailKey = period === 'morning' ? 'morningDetail' : 'eveningDetail';
    setFormData(prev => ({ ...prev, [detailKey]: { ...prev[detailKey], [field]: value } }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2"><Edit size={18} className="text-orange-500" /> {item ? 'แก้ไขตารางเรียน' : 'เพิ่มตารางเรียนใหม่'}</h3>
          <button onClick={onClose} disabled={isSaving} className="p-2 hover:bg-gray-200 rounded-full"><X size={20} /></button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 relative">
           {isSaving && (
             <div className="absolute inset-0 bg-white/60 z-10 flex items-center justify-center flex-col gap-2">
               <Loader2 className="animate-spin text-orange-600" size={40} />
               <span className="text-orange-800 font-semibold">กำลังบันทึกข้อมูลไปยัง MongoDB...</span>
             </div>
           )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div><label className="block text-xs font-bold text-gray-500 mb-1">วันที่ (ค.ศ.)</label><input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-orange-200 focus:border-orange-500" /></div>
            <div><label className="block text-xs font-bold text-gray-500 mb-1">แสดงผล</label><input value={formData.displayDate} readOnly className="w-full p-2 bg-gray-100 border border-gray-300 rounded text-gray-500" /></div>
          </div>
          <div className="flex border-b border-gray-200 mb-4">
            <button onClick={() => setActiveTab('morning')} className={`flex-1 py-3 font-medium text-sm flex items-center justify-center gap-2 border-b-2 transition-colors ${activeTab === 'morning' ? 'border-amber-500 text-amber-700 bg-amber-50' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}><Clock size={16} /> ภาคเช้า (Morning)</button>
            <button onClick={() => setActiveTab('evening')} className={`flex-1 py-3 font-medium text-sm flex items-center justify-center gap-2 border-b-2 transition-colors ${activeTab === 'evening' ? 'border-indigo-500 text-indigo-700 bg-indigo-50' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}><Clock size={16} /> ภาคค่ำ (Evening)</button>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 min-h-[300px]">
             {activeTab === 'morning' ? (
                <div className="space-y-4 animate-in fade-in duration-200">
                   <div><label className="block text-xs font-bold text-amber-700 mb-1">ชื่อวิชา</label><input value={formData.morningSubject} onChange={e => setFormData({...formData, morningSubject: e.target.value})} className="w-full p-2 border border-amber-200 rounded focus:border-amber-500" /></div>
                   <div><label className="block text-xs font-bold text-amber-700 mb-1">หัวข้อหลัก</label><input value={formData.morningDetail?.title || ''} onChange={e => updateDetail('morning', 'title', e.target.value)} className="w-full p-2 border border-amber-200 rounded focus:border-amber-500" /></div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4"><ItemsEditor items={formData.morningDetail?.items || []} onChange={items => updateDetail('morning', 'items', items)} /><TextRangeEditor ranges={formData.morningDetail?.textRanges || []} onChange={ranges => updateDetail('morning', 'textRanges', ranges)} /></div>
                </div>
             ) : (
                <div className="space-y-4 animate-in fade-in duration-200">
                   <div><label className="block text-xs font-bold text-indigo-700 mb-1">ชื่อวิชา</label><input value={formData.eveningSubject} onChange={e => setFormData({...formData, eveningSubject: e.target.value})} className="w-full p-2 border border-indigo-200 rounded focus:border-indigo-500" /></div>
                   <div><label className="block text-xs font-bold text-indigo-700 mb-1">หัวข้อหลัก</label><input value={formData.eveningDetail?.title || ''} onChange={e => updateDetail('evening', 'title', e.target.value)} className="w-full p-2 border border-indigo-200 rounded focus:border-indigo-500" /></div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4"><ItemsEditor items={formData.eveningDetail?.items || []} onChange={items => updateDetail('evening', 'items', items)} /><TextRangeEditor ranges={formData.eveningDetail?.textRanges || []} onChange={ranges => updateDetail('evening', 'textRanges', ranges)} /></div>
                </div>
             )}
          </div>
        </div>
        <div className="p-4 border-t border-gray-100 flex justify-between bg-white">
          {item ? <button onClick={() => onDelete(formData._id)} disabled={isSaving} className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 flex items-center gap-2 text-sm disabled:opacity-50"><Trash2 size={16} /> ลบรายการ</button> : <div></div>}
          <div className="flex gap-3"><button onClick={onClose} disabled={isSaving} className="px-5 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium disabled:opacity-50">ยกเลิก</button><button onClick={() => onSave(formData)} disabled={isSaving} className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 flex items-center gap-2 shadow-lg shadow-orange-200 text-sm font-medium disabled:opacity-70 disabled:cursor-not-allowed">{isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} {isSaving ? 'กำลังบันทึก...' : 'บันทึกข้อมูล'}</button></div>
        </div>
      </div>
    </div>
  );
};

const ScheduleRow = ({ 
  item, 
  isAdmin,
  onEdit,
  viewMode, // current tab ID
  config
}: { 
  item: ScheduleItem, 
  isAdmin: boolean,
  onEdit: (item: ScheduleItem) => void,
  viewMode: string,
  config?: SubjectTabConfig
}) => {
  const [expanded, setExpanded] = useState<boolean>(false);
  const isAll = viewMode === 'all';

  // Determine which parts to show
  const showMorning = isAll || config?.source === 'morning';
  const showEvening = isAll || config?.source === 'evening';

  const hasDetails = (item.morningDetail?.items?.length || 0) > 0 || 
                     (item.morningDetail?.textRanges?.length || 0) > 0 || 
                     (item.eveningDetail?.items?.length || 0) > 0 ||
                     (item.eveningDetail?.textRanges?.length || 0) > 0;

  return (
    <div className="border-b border-gray-100 last:border-none group relative">
      {isAdmin && (
        <button 
          onClick={(e) => { e.stopPropagation(); onEdit(item); }}
          className="absolute right-2 top-2 z-10 p-2 bg-white text-gray-400 hover:text-orange-500 shadow-sm rounded-full border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity"
          title="แก้ไขรายการนี้"
        >
          <Edit size={16} />
        </button>
      )}
      
      <div 
        onClick={() => hasDetails && setExpanded(!expanded)}
        className={`grid gap-4 p-4 transition-colors cursor-pointer ${
          expanded ? 'bg-orange-50' : 'hover:bg-gray-50'
        } ${isAll ? 'grid-cols-1 md:grid-cols-12' : 'grid-cols-1 md:grid-cols-10'}`}
      >
        {/* Date Column */}
        <div className={`flex md:flex-col justify-between md:justify-center md:items-start items-center ${isAll ? 'md:col-span-2' : 'md:col-span-2'}`}>
          <div className="font-bold text-gray-800">{item.displayDate}</div>
          <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full mt-1">รอบที่ {item.roundNum}</div>
        </div>

        {/* Morning Content */}
        {showMorning && (
          <div className={`${isAll ? 'md:col-span-5' : 'md:col-span-7'} border-l-4 border-amber-400 pl-3 md:border-l-0 md:pl-0 md:pr-4`}>
            <div className="text-xs font-semibold text-amber-600 mb-1 uppercase tracking-wide flex items-center gap-1">
               <Clock size={12} /> ภาคเช้า {isAll ? '' : '(แปล)'}
            </div>
            <div className="font-medium text-gray-800">{item.morningSubject}</div>
            {!isAll && item.morningDetail && <div className="mt-1 text-sm text-gray-500">{item.morningDetail.title}</div>}
          </div>
        )}

        {/* Evening Content */}
        {showEvening && (
          <div className={`${isAll ? 'md:col-span-4' : 'md:col-span-7'} border-l-4 ${viewMode === 'burapaphak' ? 'border-teal-400' : 'border-indigo-400'} pl-3 md:border-l-0 md:pl-0`}>
            <div className={`text-xs font-semibold ${viewMode === 'burapaphak' ? 'text-teal-600' : 'text-indigo-600'} mb-1 uppercase tracking-wide flex items-center gap-1`}>
              {viewMode === 'burapaphak' ? <GraduationCap size={12} /> : <Clock size={12} />} 
              {viewMode === 'burapaphak' ? 'วิชาบุรพภาค' : 'ภาคค่ำ'}
            </div>
            <div className="font-medium text-gray-800">{item.eveningSubject}</div>
            {!isAll && item.eveningDetail && <div className="mt-1 text-sm text-gray-500">{item.eveningDetail.title}</div>}
          </div>
        )}

        {/* Arrow */}
        <div className="md:col-span-1 flex items-center justify-end text-gray-400">
          {hasDetails && (expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />)}
        </div>
      </div>

      {/* Expanded Details */}
      {expanded && (
        <div className="p-4 bg-white border-t border-gray-100 animate-in fade-in slide-in-from-top-2 duration-200">
           <div className={`grid gap-8 ${isAll ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
             {showMorning && (
               <div className="relative">
                  <div className="absolute -left-4 top-0 bottom-0 w-1 bg-amber-100"></div>
                  <div className="text-amber-600 text-sm font-bold mb-2 flex items-center gap-2">
                     <Clock size={14} /> รายละเอียด: {item.morningSubject}
                  </div>
                  {item.morningDetail && <DetailRow detail={item.morningDetail} />}
               </div>
             )}
             
             {showEvening && (
               <div className="relative">
                  <div className={`absolute -left-4 top-0 bottom-0 w-1 ${viewMode === 'burapaphak' ? 'bg-teal-100' : 'bg-indigo-100'}`}></div>
                  <div className={`${viewMode === 'burapaphak' ? 'text-teal-600' : 'text-indigo-600'} text-sm font-bold mb-2 flex items-center gap-2`}>
                     <Clock size={14} /> รายละเอียด: {item.eveningSubject}
                  </div>
                  {item.eveningDetail && <DetailRow detail={item.eveningDetail} />}
               </div>
             )}
           </div>
        </div>
      )}
    </div>
  );
};

const LoginModal = ({ onClose, onLogin }: { onClose: () => void, onLogin: () => void }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'pali2568') { onLogin(); onClose(); } else { setError('รหัสผ่านไม่ถูกต้อง'); }
  };
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="bg-orange-600 p-4 text-white text-center"><Lock size={32} className="mx-auto mb-2" /><h3 className="text-lg font-bold">เข้าสู่ระบบแอดมิน</h3></div>
        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">รหัสผ่าน</label><input type="password" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none" value={password} onChange={(e) => setPassword(e.target.value)} autoFocus />{error && <p className="text-red-500 text-xs mt-1">{error}</p>}</div>
          <div className="flex gap-3"><button type="button" onClick={onClose} className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">ยกเลิก</button><button type="submit" className="flex-1 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-medium">เข้าสู่ระบบ</button></div>
        </form>
      </div>
    </div>
  );
};

const App = () => {
  const [grades, setGrades] = useState<GradeLevel[]>([]);
  const [selectedGradeId, setSelectedGradeId] = useState<string>('pt3');
  const [selectedRoundIndex, setSelectedRoundIndex] = useState<number>(0);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [showLogin, setShowLogin] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<string>('all');
  const [editingItem, setEditingItem] = useState<ScheduleItem | null>(null);
  const [isAddingItem, setIsAddingItem] = useState<boolean>(false);

  // Load Data
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const data = await scheduleService.getGrades();
        setGrades(data);
      } catch (err) {
        console.error(err);
        setGrades(INITIAL_DATA);
      } finally { setIsLoading(false); }
    };
    loadData();
  }, []);

  const saveData = async (newData: GradeLevel[]) => {
    try { setIsSaving(true); await scheduleService.saveGrades(newData); setGrades(newData); } 
    catch (err) { alert('บันทึกไม่สำเร็จ'); } finally { setIsSaving(false); }
  };

  const currentGrade = grades.find(g => g._id === selectedGradeId) || grades[0];
  const currentRound = currentGrade?.rounds[selectedRoundIndex] || currentGrade?.rounds[0];
  const subjectConfigs = SUBJECT_CONFIGS[selectedGradeId] || SUBJECT_CONFIGS['pt1-2'];
  const currentConfig = subjectConfigs.find(c => c.id === viewMode);

  if (isLoading && grades.length === 0) return <div className="min-h-screen bg-[#FFFBEB] flex flex-col items-center justify-center text-orange-600 gap-4"><Loader2 size={48} className="animate-spin" /><p className="font-medium animate-pulse">กำลังเชื่อมต่อฐานข้อมูล MongoDB...</p></div>;
  if (!currentGrade) return <div className="p-10 text-center">Data Error.</div>;

  const handleGradeChange = (id: string) => { setSelectedGradeId(id); setSelectedRoundIndex(0); setViewMode('all'); };

  const filteredSchedule = currentRound.schedule.filter(item => {
    if (viewMode === 'all') return true;
    if (!currentConfig) return true;
    
    // Determine content to check
    const contentToCheck = currentConfig.source === 'morning' ? item.morningSubject : item.eveningSubject;
    
    // Check keywords
    if (currentConfig.keyword && !contentToCheck.includes(currentConfig.keyword)) return false;
    if (currentConfig.excludeKeyword && contentToCheck.includes(currentConfig.excludeKeyword)) return false;
    
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FFFBEB] font-sans text-gray-800 pb-12 relative">
      <header className="bg-gradient-to-r from-orange-800 via-orange-700 to-amber-600 text-white shadow-lg sticky top-0 z-20">
        <div className="container mx-auto px-4 py-4 md:py-6">
          <div className="flex flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="hidden md:flex p-3 bg-white/10 rounded-full backdrop-blur-sm border border-white/20"><Book size={36} className="text-white" /></div>
              <div>
                <div className="text-orange-100 text-xs md:text-sm font-medium mb-1 tracking-wider opacity-90">โรงเรียนมหาวชิราลงกรณราชวิทยาลัย</div>
                <h1 className="text-xl md:text-3xl font-bold leading-tight">ตารางการอบรมบาลี</h1>
                <p className="text-orange-100 text-xs md:text-sm mt-1 opacity-80">อบรมโดย พระมหาณัฐ รตนปญฺโญ | ปีพุทธศักราช ๒๕๖๘</p>
              </div>
            </div>
            <div className="flex items-center gap-3">{isAdmin && <span className="bg-red-500/90 text-white text-xs px-3 py-1 rounded-full font-bold shadow-sm animate-pulse flex items-center gap-1 border border-red-400"><Edit size={10} /> แก้ไขข้อมูล</span>}</div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 mt-6">
        <div className="bg-white rounded-xl shadow-md p-2 mb-6 flex flex-wrap justify-center gap-2 border border-orange-100 relative z-10">
          {grades.map((grade) => (
            <button key={grade._id} onClick={() => handleGradeChange(grade._id)} className={`flex-1 min-w-[140px] max-w-[240px] flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 ${selectedGradeId === grade._id ? 'bg-orange-50 text-orange-700 border border-orange-200 font-bold shadow-sm' : 'hover:bg-gray-50 text-gray-500 font-medium'}`}>
              <GraduationCap size={20} className={selectedGradeId === grade._id ? "text-orange-600" : "text-gray-400"} /><div className="flex flex-col items-start"><span>{grade.title}</span><span className="text-[10px] opacity-70 font-normal hidden md:inline">{grade.subtitle}</span></div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white rounded-xl shadow-sm border border-orange-100 overflow-hidden">
              <div className="bg-orange-50/50 p-4 border-b border-orange-100 flex justify-between items-center"><h3 className="font-semibold text-orange-900 flex items-center gap-2"><Calendar size={18} /> เลือกรอบการอบรม</h3></div>
              <div className="p-2 space-y-1">
                {currentGrade.rounds.map((round, index) => (
                  <div key={round._id} className="relative group">
                    <button onClick={() => setSelectedRoundIndex(index)} className={`w-full text-left p-3 rounded-lg flex items-center justify-between transition-colors ${selectedRoundIndex === index ? 'bg-amber-100 text-amber-900 font-medium' : 'hover:bg-gray-50 text-gray-600'}`}><span>{round.title}</span><div className="flex items-center gap-2">{round.status === 'active' && <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700">เปิด</span>}{round.status === 'upcoming' && <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">รอ</span>}{round.status === 'completed' && <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-500">จบ</span>}</div></button>
                    {isAdmin && <button onClick={(e) => { e.stopPropagation(); const newGrades = [...grades]; newGrades.find(g => g._id === selectedGradeId)!.rounds.find(r => r._id === round._id)!.status = round.status === 'upcoming' ? 'active' : round.status === 'active' ? 'completed' : 'upcoming'; saveData(newGrades); }} className="absolute right-12 top-1/2 -translate-y-1/2 p-1 bg-white border rounded shadow opacity-0 group-hover:opacity-100 text-xs hover:bg-gray-100 transition-opacity">สถานะ</button>}
                  </div>
                ))}
              </div>
               {isAdmin && <div className="p-2 border-t border-gray-100 bg-gray-50"><button className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-400 text-sm hover:border-orange-300 hover:text-orange-500 flex justify-center items-center gap-2"><Plus size={16} /> เพิ่มรอบการอบรม</button></div>}
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2"><Info size={18} className="text-orange-500" /> ข้อมูลชั้นเรียน</h4>
              <p className="text-sm text-gray-600 mb-3">{currentGrade.description}</p>
              <div className={`text-xs pt-3 border-t border-gray-100 flex items-center gap-2 ${API_CONFIG.USE_REAL_SERVER ? 'text-blue-600' : 'text-gray-400'}`}>{API_CONFIG.USE_REAL_SERVER ? <><Wifi size={14} className="text-blue-500"/><span className="font-medium">Connected to MongoDB</span></> : <><Database size={14} className="text-gray-400"/><span>Local Store (Simulating Mongo)</span></>}</div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-md border border-orange-100 overflow-hidden min-h-[500px] flex flex-col">
              <div className="p-6 border-b border-gray-100 bg-gradient-to-br from-white to-orange-50/30 relative">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1"><span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded font-bold uppercase tracking-wide">{currentGrade.title}</span>{currentRound.status === 'active' && <span className="flex items-center gap-1 text-green-600 text-xs font-medium"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> กำลังดำเนินการ</span>}</div>
                    <h2 className="text-2xl font-bold text-gray-900">{currentRound.title}</h2>
                    <p className="text-gray-600 mt-2">{currentRound.description}</p>
                  </div>
                  {isAdmin && <button onClick={() => { setIsAddingItem(true); setEditingItem(null); }} className="bg-orange-600 text-white px-4 py-2 rounded-lg shadow-lg shadow-orange-200 hover:bg-orange-700 flex items-center gap-2 transition-transform active:scale-95"><Plus size={18} /> เพิ่มตารางเรียน</button>}
                </div>

                <div className="flex items-center gap-2 mt-6 overflow-x-auto pb-1 no-scrollbar">
                   {subjectConfigs.map(config => {
                     const Icon = config.icon;
                     const isActive = viewMode === config.id;
                     return (
                      <button 
                        key={config.id}
                        onClick={() => setViewMode(config.id)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors whitespace-nowrap border ${
                          isActive 
                          ? `${config.colorClass} text-white border-transparent shadow-md` 
                          : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <Icon size={16} /> {config.label}
                      </button>
                     );
                   })}
                </div>
              </div>

              <div className="bg-white flex-grow relative">
                {isSaving && <div className="absolute top-0 left-0 w-full h-1 bg-orange-100 overflow-hidden z-10"><div className="w-1/3 h-full bg-orange-500 animate-loading-bar"></div></div>}
                
                {filteredSchedule.length > 0 ? (
                  <div>
                    <div className={`hidden md:grid gap-4 p-4 bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200 ${viewMode === 'all' ? 'grid-cols-12' : 'grid-cols-10'}`}>
                      <div className="col-span-2">วัน/เดือน/ปี</div>
                      {viewMode === 'all' && <><div className="col-span-5">ภาคเช้า (แปล/ไวยากรณ์)</div><div className="col-span-4">ภาคค่ำ (สัมพันธ์/กลับ)</div></>}
                      {viewMode !== 'all' && <div className="col-span-7">เนื้อหาวิชา {currentConfig?.label}</div>}
                      <div className="col-span-1 text-right">รายละเอียด</div>
                    </div>
                    <div>
                      {filteredSchedule.map((item) => (
                        <ScheduleRow 
                          key={item._id} 
                          item={item} 
                          isAdmin={isAdmin}
                          onEdit={(itm) => { setIsAddingItem(false); setEditingItem(itm); }}
                          viewMode={viewMode}
                          config={currentConfig}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 text-gray-400 px-4">
                    <div className="bg-gray-50 p-6 rounded-full mb-4"><Calendar size={48} className="text-gray-300" /></div>
                    <h3 className="text-lg font-medium text-gray-600">ไม่พบตารางเรียนสำหรับหมวดวิชานี้</h3>
                    <p className="text-sm mt-1 mb-6">ลองเปลี่ยนหมวดวิชา หรือเจ้าหน้าที่ยังไม่ได้เพิ่มข้อมูล</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="fixed bottom-6 right-6 z-40">
        <button onClick={() => isAdmin ? setIsAdmin(false) : setShowLogin(true)} className={`p-4 rounded-full shadow-xl transition-all duration-300 ${isAdmin ? 'bg-red-600 text-white hover:bg-red-700 rotate-0' : 'bg-gray-800 text-gray-200 hover:bg-black hover:text-white'}`} title={isAdmin ? "ออกจากระบบแอดมิน" : "เข้าสู่ระบบแอดมิน"}>{isAdmin ? <Unlock size={24} /> : <Lock size={24} />}</button>
      </div>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} onLogin={() => setIsAdmin(true)} />}
      {(editingItem || isAddingItem) && <EditScheduleModal item={editingItem} onClose={() => { setEditingItem(null); setIsAddingItem(false); }} onSave={(item) => { const newGrades = [...grades]; const grade = newGrades.find(g => g._id === selectedGradeId)!; const round = grade.rounds[selectedRoundIndex]; if (isAddingItem) round.schedule.push(item); else round.schedule = round.schedule.map(s => s._id === item._id ? item : s); round.schedule.sort((a,b) => a.date.localeCompare(b.date)); saveData(newGrades); setEditingItem(null); setIsAddingItem(false); }} onDelete={(id) => { if(!confirm('ลบ?')) return; const newGrades = [...grades]; const grade = newGrades.find(g => g._id === selectedGradeId)!; grade.rounds[selectedRoundIndex].schedule = grade.rounds[selectedRoundIndex].schedule.filter(s => s._id !== id); saveData(newGrades); setEditingItem(null); }} isSaving={isSaving} />}
      
      <style>{`@keyframes loading-bar { 0% { margin-left: -30%; width: 30%; } 50% { width: 60%; } 100% { margin-left: 100%; width: 30%; } } .animate-loading-bar { animation: loading-bar 1.5s infinite linear; } .no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }`}</style>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);