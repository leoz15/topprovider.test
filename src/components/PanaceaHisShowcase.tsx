import React from 'react';
import { RevealText } from './RevealText';

const SCENARIO_FLOW_SRC = `${import.meta.env.BASE_URL}assets/panacea-his-scenario-flow.png`;
const STANDARD_30_SRC = `${import.meta.env.BASE_URL}assets/panacea-his-standard-30.png`;
const SPECIAL_34_SRC = `${import.meta.env.BASE_URL}assets/panacea-his-special-34.png`;
const HIS_CLINICAL_PHOTO =
  'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80';

const DESIGN_CONCEPT_BULLETS = [
  'รองรับการทำงานแบบ One System ครอบคลุมทั้ง Front Office และ Back Office',
  'เชื่อมโยงข้อมูลการรักษาพยาบาลแบบไร้รอยต่อ ลดความซ้ำซ้อนในการบันทึกข้อมูลของบุคลากร',
  'สนับสนุนมาตรฐานความปลอดภัยผู้ป่วยและการรับรองคุณภาพโรงพยาบาล (HA, JCI, TMI, P4P)',
  'ออกแบบหน้าจอใช้งานง่าย เป็นมิตรต่อแพทย์ พยาบาล เภสัชกร และเจ้าหน้าที่ทุกแผนก',
  'รองรับการเชื่อมต่ออุปกรณ์การแพทย์ ระบบห้องปฏิบัติการ (LIS), รังสีวิทยา (PACS) และระบบเคลม',
  'แสดงสถานะทางการเงิน รายรับ-รายจ่าย และต้นทุนบริการแบบเรียลไทม์สำหรับผู้บริหาร',
  'รองรับการขยายตัวสู่โรงพยาบาลอัจฉริยะ (Smart Hospital) และการใช้งานผ่านทุกอุปกรณ์',
];

export const PanaceaHisShowcase: React.FC = () => {
  return (
    <div className="py-10 sm:py-12 space-y-12 sm:space-y-14">
      {/* =====================================================================
          1. DESIGN CONCEPT FOR HIS (Banner + 2-Column Photo/Bullets + 3 Paragraphs)
      ===================================================================== */}
      <div className="space-y-8 sm:space-y-10">
        {/* Soft Blue Banner Header matching Reference Mockup */}
        <div className="rounded-2xl bg-[#E8F2FF] border border-[#D4E6FF] px-6 py-5 sm:py-6 text-center">
          <RevealText
            as="h3"
            text="Design Concept for HIS"
            finalColor="#17233F"
            className="text-xl sm:text-2xl lg:text-[26px] font-bold text-[#17233F] tracking-tight"
          />
          <p className="text-xs sm:text-sm md:text-base font-semibold text-[#059669] mt-1">
            การออกแบบระบบสารสนเทศโรงพยาบาล (Panacea Plus HIS) เพื่อยกระดับคุณภาพการบริการและการบริหารจัดการ
          </p>
        </div>

        {/* 2-Column: Left Medical Monitor Photo + Right Bullet List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-[22px] overflow-hidden border border-[#E5EAF2] shadow-[0_14px_35px_rgba(17,27,70,0.08)] bg-slate-100">
              <img
                src={HIS_CLINICAL_PHOTO}
                alt="ทีมแพทย์และพยาบาลใช้งานระบบสารสนเทศโรงพยาบาล Panacea Plus HIS"
                className="w-full h-[260px] sm:h-[310px] object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F8FAFD] rounded-[22px] border border-[#E5EAF2] p-5 sm:p-7">
            <ul className="space-y-2.5 sm:space-y-3 text-sm sm:text-[15px] text-[#17233F] leading-relaxed">
              {DESIGN_CONCEPT_BULLETS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0866F5] mt-2.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3 Quality Pillars Paragraphs (Exact User Copy) */}
        <div className="space-y-5 text-sm sm:text-[15px] text-[#334155] leading-relaxed bg-white rounded-[22px] border border-[#E5EAF2] p-6 sm:p-8 shadow-2xs">
          <p>
            <strong className="text-[#17233F] font-bold">
              คุณภาพการสนับสนุนองค์กร/ผู้บริหาร:{' '}
            </strong>
            การเข้าถึงและบริหารจัดการข้อมูลตาม Business Process ได้ทุกที่ทุกเวลา มีตัวชี้วัด
            Adoption Model, HA, TMI, JCI, P4P แสดงสถานะทางการเงิน รายรับและรายจ่าย ที่เป็นปัจจุบัน
            สนับสนุนการวิเคราะห์ต้นทุนระดับหน่วยงาน (Material Cost, Labor Cost, Capital Cost)
            ต้นทุนต่อครั้งในการให้บริการ และต้นทุนรายโรค
          </p>

          <p>
            <strong className="text-[#17233F] font-bold">คุณภาพการสนับสนุนบุคลากร: </strong>
            สนับสนุนการให้บริการทางการแพทย์: ลดภาระงาน, ลดความซ้ำซ้อนในการบันทึกข้อมูล,
            ลดการใช้กระดาษ, ลดระยะเวลาการสรุปรายงานและผลดำเนินการตามตัวชี้วัด สนับสนุนระบบ Back
            Office ที่สอดคล้องและรองรับเชื่อมต่อ: เทคโนโลยีการเงินการคลัง, เทคโนโลยีด้านโลจิสติกส์
            ร่วมพัฒนาต่อยอด เพื่อการบริการ บริหาร วิชาการและงานวิจัย
            มีความเป็นมิตรกับผู้ให้บริการและมีความสุขในการทำงาน
          </p>

          <p>
            <strong className="text-[#17233F] font-bold">
              คุณภาพการสนับสนุนด้านบริการและพัฒนาระบบอย่างต่อเนื่อง:{' '}
            </strong>
            รองรับทุกระดับการให้บริการที่มาตรฐานทั้งภาครัฐและเอกชน
            สนับสนุนการตัดสินใจบริหารด้วยข้อมูล (Data Driven Organization)
            เพิ่มประสิทธิภาพการสื่อสารภายในองค์กรและการสื่อสารกับผู้ป่วย
            มีความยืดหยุ่นพร้อมเชื่อมต่อกับทุกระบบเทคโนโลยีสารสนเทศทั้งในปัจจุบันและอนาคต
            พัฒนาด้วยเทคโนโลยีและนวัตกรรมที่ทันสมัยรองรับการใช้งานผ่านอุปกรณ์ทุกชนิด
          </p>
        </div>

        {/* Isometric Scenario Flow Diagram (Image 1) */}
        <div className="rounded-[24px] bg-white border border-[#E5EAF2] p-4 sm:p-6 lg:p-8 shadow-[0_12px_35px_rgba(17,27,70,0.05)]">
          <img
            src={SCENARIO_FLOW_SRC}
            alt="1. Front-Back Project Scenario Flow — Panacea Plus HIS"
            className="w-full h-auto rounded-xl object-contain mx-auto"
          />
        </div>
      </div>

      {/* =====================================================================
          2. FRONT & BACK PROJECT (HIS) STANDARD MODULE (30 ระบบงานพื้นฐาน)
      ===================================================================== */}
      <div className="space-y-6">
        <div className="rounded-2xl bg-[#E8F2FF] border border-[#D4E6FF] px-6 py-5 sm:py-6 text-center">
          <RevealText
            as="h3"
            text="Front & Back Project (HIS) Standard Module"
            finalColor="#17233F"
            className="text-xl sm:text-2xl lg:text-[26px] font-bold text-[#17233F] tracking-tight"
          />
          <p className="text-sm sm:text-base font-semibold text-[#059669] mt-1">
            ระบบงานพื้นฐาน 30 ระบบงาน
          </p>
        </div>

        <div className="rounded-[24px] bg-white border border-[#E5EAF2] p-3 sm:p-5 lg:p-6 shadow-[0_12px_35px_rgba(17,27,70,0.05)]">
          <img
            src={STANDARD_30_SRC}
            alt="Front & Back Project (HIS) Standard Module — ระบบงานพื้นฐาน 30 ระบบงาน"
            className="w-full h-auto rounded-2xl object-contain mx-auto"
          />
        </div>
      </div>

      {/* =====================================================================
          3. PROGRAM FRONT & BACK PROJECT (HIS) (34 ระบบงานเฉพาะทาง)
      ===================================================================== */}
      <div className="space-y-6">
        <div className="rounded-2xl bg-[#E8F2FF] border border-[#D4E6FF] px-6 py-5 sm:py-6 text-center">
          <RevealText
            as="h3"
            text="Program Front & Back Project (HIS)"
            finalColor="#17233F"
            className="text-xl sm:text-2xl lg:text-[26px] font-bold text-[#17233F] tracking-tight"
          />
          <p className="text-sm sm:text-base font-semibold text-[#059669] mt-1">
            ระบบเฉพาะทาง 34 ระบบงาน
          </p>
        </div>

        <div className="rounded-[24px] bg-white border border-[#E5EAF2] p-3 sm:p-5 lg:p-6 shadow-[0_12px_35px_rgba(17,27,70,0.05)]">
          <img
            src={SPECIAL_34_SRC}
            alt="Program Front & Back Project (HIS) — ระบบเฉพาะทาง 34 ระบบงาน"
            className="w-full h-auto rounded-2xl object-contain mx-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default PanaceaHisShowcase;
