import React from 'react';
import {
  Server,
  Database,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Cpu,
  FileCheck2,
  Building2,
  Layers,
  BarChart3,
  RefreshCw,
  Lock,
  UserCheck,
  Activity,
} from 'lucide-react';
import { RevealText } from './RevealText';

const CONTEXT_DIAGRAM_SRC = `${import.meta.env.BASE_URL}assets/vitanix-context-diagram.jpg`;

/**
 * 0. Top Context Diagram Showcase Section (Placed at the very top of Vitanix Claim Product Detail)
 *    Displays the official Context Diagram Claim image + 4-stage architecture explanation cards
 */
export const VitanixContextDiagramSection: React.FC = () => {
  const flowStages = [
    {
      step: '01',
      title: 'เชื่อมต่อ HIS เดิมได้ทันที',
      tag: '43 แฟ้ม • Query or Store',
      desc: 'ดึงข้อมูลจาก HIS Web และ HIS Database เดิมผ่าน Query or Store และโครงสร้าง 43 แฟ้ม โดยไม่ต้องรื้อหรือเปลี่ยนระบบ HIS หลักของโรงพยาบาล',
      accent: 'text-[#0866F5] bg-blue-50 border-blue-200',
    },
    {
      step: '02',
      title: 'ขอ Authen & Approve Code อัตโนมัติ',
      tag: 'Real-Time API',
      desc: 'เชื่อมต่อ API เพื่อตรวจสอบสิทธิ ขอ Authen Code และ Approve Code จากเครื่องอ่านบัตรและระบบยืนยันตัวตนได้อย่างรวดเร็วแม่นยำ',
      accent: 'text-[#13A8E8] bg-sky-50 border-sky-200',
    },
    {
      step: '03',
      title: 'ศูนย์กลาง Claim & Data Warehouse',
      tag: 'Inventory DB & Warehouse',
      desc: 'ประมวลผลและคัดกรองข้อมูลการเบิกจ่ายผ่าน Panacea / Vitanix Claim พร้อมจัดเก็บลง Inventory Database และ Claim Data Warehouse เพื่อวิเคราะห์ย้อนหลัง',
      accent: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    },
    {
      step: '04',
      title: 'ส่งเคลมตรงผ่าน API Gov Claim',
      tag: 'MOPH • SSO • FDH • NHSO',
      desc: 'เชื่อมต่อส่งข้อมูลการเบิกจ่ายสู่ 4 หน่วยงานภาครัฐหลัก ได้แก่ MOPH Claim, สำนักงานประกันสังคม, FDH (Financial Data Hub) และ สปสช. (NHSO)',
      accent: 'text-indigo-700 bg-indigo-50 border-indigo-200',
    },
  ];

  return (
    <div className="py-10 sm:py-12 border-b border-[#E5EAF2]">
      <div className="rounded-[28px] bg-gradient-to-b from-[#F8FAFD] via-white to-[#F8FAFD] border border-[#E5EAF2] p-5 sm:p-8 lg:p-10 shadow-[0_14px_40px_rgba(17,27,70,0.05)]">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9">
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#0866F5] bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full mb-3">
            CONTEXT DIAGRAM • CLAIM ARCHITECTURE
          </span>
          <RevealText
            as="h3"
            text="ภาพรวมโครงสร้างการเชื่อมต่อระบบ Vitanix Claim (Context Diagram)"
            finalColor="#17233F"
            className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#17233F] tracking-tight leading-snug"
          />
          <p className="text-xs sm:text-sm text-[#64748B] mt-2.5 leading-relaxed">
            ออกแบบสถาปัตยกรรมให้เชื่อมต่อกับระบบ <strong className="text-[#17233F]">HIS เดิม</strong> ของโรงพยาบาลได้อย่างราบรื่นผ่านโครงสร้าง{' '}
            <strong className="text-[#17233F]">43 แฟ้ม / Query or Store</strong> พร้อมเชื่อมโยง{' '}
            <strong className="text-[#0866F5]">Authen Code, Approve Code</strong> และ{' '}
            <strong className="text-[#0866F5]">API Gov Claim</strong> สู่กองทุนสุขภาพภาครัฐครบทั้ง 4 ช่องทางในระบบเดียว
          </p>
        </div>

        {/* Official Context Diagram Image Frame */}
        <div className="max-w-4xl mx-auto rounded-[22px] bg-white border border-[#E5EAF2] p-3 sm:p-6 shadow-[0_10px_30px_rgba(17,27,70,0.05)] mb-7 sm:mb-9">
          <img
            src={CONTEXT_DIAGRAM_SRC}
            alt="Context Diagram Claim — HIS เดิม เชื่อมต่อ Panacea / Vitanix Claim สู่ MOPH Claim, สำนักงานประกันสังคม, FDH และ NHSO"
            className="w-full h-auto rounded-xl object-contain mx-auto"
          />
        </div>

        {/* 4-Stage Architecture Breakdown Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {flowStages.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-white border border-[#E5EAF2] hover:border-[#0866F5]/40 p-4 sm:p-5 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-bold text-[#0866F5] bg-blue-50 px-2.5 py-0.5 rounded-full">
                    STEP {item.step}
                  </span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${item.accent}`}>
                    {item.tag}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[#17233F] mb-1.5 leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * 1. System Architecture Diagram (Modeled after Image 1's Panacea/Vitanix Claim Architecture)
 *    Shows: Hospital HIS & DB <-> Vitanix Claim Server <-> 4 Healthcare Funds (NHSO, CGD, SSO, FDH)
 */
export const VitanixArchitectureDiagram: React.FC = () => {
  const funds = [
    {
      code: 'สปสช. (NHSO)',
      desc: 'UC / e-Claim / Authen',
      badgeBg: 'bg-blue-50 text-[#0866F5] border-blue-200',
      dot: 'bg-[#0866F5]',
    },
    {
      code: 'กรมบัญชีกลาง (CGD)',
      desc: 'ข้าราชการ CSCD / OCPA',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      dot: 'bg-amber-500',
    },
    {
      code: 'ประกันสังคม (SSO)',
      desc: 'สิทธิประกันสังคม OP / IP',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      dot: 'bg-emerald-500',
    },
    {
      code: 'FDH / MOPH',
      desc: 'Financial Data Hub & กองทุนเฉพาะทาง',
      badgeBg: 'bg-sky-50 text-[#13A8E8] border-sky-200',
      dot: 'bg-[#13A8E8]',
    },
  ];

  return (
    <div className="rounded-[24px] bg-gradient-to-br from-[#F8FAFD] via-white to-blue-50/40 border border-[#E5EAF2] shadow-[0_16px_40px_rgba(17,27,70,0.06)] p-4 sm:p-6 select-none">
      {/* Diagram Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5EAF2]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#0866F5] text-white flex items-center justify-center">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#17233F]">Vitanix Claim • System Architecture</p>
            <p className="text-[10px] text-[#64748B]">End-to-End Hospital HIS to Multi-Fund e-Claim Gateway</p>
          </div>
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          Auto Sync API
        </span>
      </div>

      {/* Top Layer: Hospital Users & BI */}
      <div className="flex items-center justify-center gap-2.5 mb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E5EAF2] shadow-2xs text-[11px] font-semibold text-[#17233F]">
          <UserCheck className="w-3.5 h-3.5 text-[#0866F5]" />
          <span>เจ้าหน้าที่เวชระเบียน / การเงิน</span>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E5EAF2] shadow-2xs text-[11px] font-semibold text-[#17233F]">
          <BarChart3 className="w-3.5 h-3.5 text-[#13A8E8]" />
          <span>Executive BI Dashboard</span>
        </div>
      </div>

      {/* 3-Zone Architecture Flow */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
        {/* Zone 1: Hospital On-Premise */}
        <div className="sm:col-span-3 rounded-2xl bg-white border border-dashed border-slate-300 p-3 flex flex-col justify-between gap-2.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 text-center">
            Hospital HIS
          </p>
          <div className="space-y-2">
            <div className="p-2 rounded-xl bg-[#F5F8FC] border border-[#E5EAF2] flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#0866F5] shrink-0" />
              <div>
                <p className="text-[10px] font-bold text-[#17233F]">HIS Server</p>
                <p className="text-[9px] text-[#64748B]">OPD / IPD / Lab / Drug</p>
              </div>
            </div>
            <div className="p-2 rounded-xl bg-[#F5F8FC] border border-[#E5EAF2] flex items-center gap-2">
              <Database className="w-4 h-4 text-[#13A8E8] shrink-0" />
              <div>
                <p className="text-[10px] font-bold text-[#17233F]">HIS Database</p>
                <p className="text-[9px] text-[#64748B]">16-File Data Source</p>
              </div>
            </div>
          </div>
          <div className="text-center pt-1">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 text-[9px] font-semibold text-[#0866F5]">
              Secure Sync <ArrowRight className="w-2.5 h-2.5" />
            </span>
          </div>
        </div>

        {/* Zone 2: Vitanix Claim Server Core (Green/Blue Highlighted Box like Image 1) */}
        <div className="sm:col-span-5 rounded-2xl bg-gradient-to-b from-emerald-50/60 via-white to-blue-50/50 border-2 border-dashed border-emerald-400/80 p-3 flex flex-col justify-between gap-2.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
              Vitanix Claim Server
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>

          <div className="space-y-2">
            <div className="p-2.5 rounded-xl bg-white border border-blue-200/80 shadow-2xs flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#0866F5] text-white flex items-center justify-center shrink-0">
                <Server className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-[#17233F]">Pre-Audit &amp; 16-File Engine</p>
                <p className="text-[9px] text-[#64748B]">ตรวจรหัสโรค, สิทธิ, C-Rule ก่อนส่งเคลม</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 rounded-xl bg-white border border-[#E5EAF2]">
                <p className="text-[10px] font-bold text-[#0866F5]">Catalog Sync</p>
                <p className="text-[9px] text-[#64748B]">Drug &amp; Lab API</p>
              </div>
              <div className="p-2 rounded-xl bg-white border border-[#E5EAF2]">
                <p className="text-[10px] font-bold text-emerald-700">REP / STM</p>
                <p className="text-[9px] text-[#64748B]">Auto Reconcile</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] text-[#64748B] pt-1 border-t border-emerald-200/60">
            <span className="flex items-center gap-1 font-medium text-emerald-700">
              <Lock className="w-3 h-3" /> Encrypted API
            </span>
            <span className="font-semibold text-[#0866F5]">Audit Log • Role-Based</span>
          </div>
        </div>

        {/* Zone 3: External Funds & Government Gateways */}
        <div className="sm:col-span-4 flex flex-col justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 text-center sm:text-left px-1">
            Healthcare Funds API
          </p>
          {funds.map((fund) => (
            <div
              key={fund.code}
              className="p-2 rounded-xl bg-white border border-[#E5EAF2] shadow-2xs flex items-center gap-2 hover:border-[#0866F5]/40 transition-colors"
            >
              <span className={`w-2 h-2 rounded-full shrink-0 ${fund.dot}`} />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold text-[#17233F] truncate">{fund.code}</p>
                <p className="text-[9px] text-[#64748B] truncate">{fund.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * 2. Pre-Audit 16-File, C-Rule & REP/STM Tracking UI Mockup (Replaces 2nd Office Photo)
 */
export const VitanixPreAuditMockup: React.FC = () => {
  const pipelineSteps = [
    { step: '1', label: 'ตรวจสิทธิ / Authen', status: 'done' },
    { step: '2', label: 'Pre-Audit 16 แฟ้ม', status: 'done' },
    { step: '3', label: 'ส่งเคลมกองทุน', status: 'done' },
    { step: '4', label: 'นำเข้า REP', status: 'active' },
    { step: '5', label: 'รับยอด STM', status: 'pending' },
  ];

  const queueRows = [
    {
      fund: 'OP-Anywhere (UC)',
      detail: 'ครบ 16 แฟ้ม • Authen Code ผ่าน',
      badge: 'ได้รับ STM แล้ว',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      fund: 'IPD-UCS (DRG / RW)',
      detail: 'ตรวจรหัส ICD-10 & หัตถการผ่าน',
      badge: 'ส่ง REP สำเร็จ',
      badgeClass: 'bg-blue-50 text-[#0866F5] border-blue-200',
    },
    {
      fund: 'ข้าราชการ (CGD / CSCD)',
      detail: 'เชื่อม Drug & Lab Catalog ถูกต้อง',
      badge: 'ผ่าน Pre-Audit',
      badgeClass: 'bg-sky-50 text-[#13A8E8] border-sky-200',
    },
    {
      fund: 'PPFS / กองทุนเฉพาะทาง',
      detail: 'ตรวจพบเงื่อนไข C กองทุน (แก้ไขก่อนส่ง)',
      badge: 'ติด C • รอแก้ไข',
      badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    },
  ];

  return (
    <div className="rounded-[24px] bg-gradient-to-br from-[#F8FAFD] via-white to-sky-50/40 border border-[#E5EAF2] shadow-[0_16px_40px_rgba(17,27,70,0.06)] p-4 sm:p-6 select-none">
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5EAF2]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#13A8E8] text-white flex items-center justify-center">
            <FileCheck2 className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#17233F]">Pre-Audit 16 แฟ้ม &amp; REP / STM Tracker</p>
            <p className="text-[10px] text-[#64748B]">Real-Time Claim Validation &amp; C-Rule Error Detection</p>
          </div>
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-[#0866F5] border border-blue-200">
          Live Audit
        </span>
      </div>

      {/* 5-Step Claim Workflow Pipeline */}
      <div className="bg-white rounded-2xl border border-[#E5EAF2] p-3 mb-3.5">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
          Automated Claim Workflow Pipeline
        </p>
        <div className="grid grid-cols-5 gap-1.5">
          {pipelineSteps.map((s) => (
            <div
              key={s.step}
              className={`rounded-xl p-2 text-center border ${
                s.status === 'done'
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-800'
                  : s.status === 'active'
                  ? 'bg-blue-50 border-[#0866F5]/40 text-[#0866F5]'
                  : 'bg-[#F8FAFC] border-[#E5EAF2] text-[#64748B]'
              }`}
            >
              <div className="text-[10px] font-mono font-bold">0{s.step}</div>
              <div className="text-[9px] font-semibold leading-tight mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 3 Status Cards */}
      <div className="grid grid-cols-3 gap-2 mb-3.5">
        <div className="bg-white rounded-xl border border-[#E5EAF2] p-2.5 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          <div>
            <p className="text-[9px] text-[#64748B]">ผ่าน Pre-Audit</p>
            <p className="text-[11px] font-bold text-[#17233F]">พร้อมส่งเบิก</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-[#E5EAF2] p-2.5 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
          <div>
            <p className="text-[9px] text-[#64748B]">แจ้งเตือนติด C</p>
            <p className="text-[11px] font-bold text-amber-600">แก้ไขล่วงหน้า</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-[#E5EAF2] p-2.5 flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#0866F5] shrink-0" />
          <div>
            <p className="text-[9px] text-[#64748B]">นำเข้า REP / STM</p>
            <p className="text-[11px] font-bold text-[#0866F5]">กระทบยอดอัตโนมัติ</p>
          </div>
        </div>
      </div>

      {/* Claim Validation Queue Table */}
      <div className="bg-white rounded-2xl border border-[#E5EAF2] p-3 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-bold text-[#64748B] pb-1.5 border-b border-slate-100">
          <span>รายการตรวจสอบตามกองทุน</span>
          <span>สถานะ</span>
        </div>
        {queueRows.map((row, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between gap-2 py-1 border-b border-slate-50 last:border-b-0"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-[#17233F] truncate">{row.fund}</p>
              <p className="text-[9px] text-[#64748B] truncate">{row.detail}</p>
            </div>
            <span
              className={`shrink-0 px-2 py-0.5 rounded-full text-[9px] font-semibold border ${row.badgeClass}`}
            >
              {row.badge}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * 3. Vitanix Claim Complete Modules Grid (6 Core Capability Pillars summarizing all 10 sections from Image 1)
 */
export const VitanixModulesGrid: React.FC = () => {
  const modules = [
    {
      num: '01',
      icon: UserCheck,
      title: 'ตรวจสอบสิทธิ & Authen Code',
      subtitle: 'Eligibility & Authentication',
      items: [
        'ตรวจสอบสิทธิการรักษาพยาบาลอัตโนมัติทุกสิทธิ',
        'เชื่อมต่อระบบ NHSO Authen และออก Authen Code',
        'รองรับการปิดสิทธิและยืนยันตัวตนผู้รับบริการอย่างแม่นยำ',
      ],
    },
    {
      num: '02',
      icon: Layers,
      title: 'เบิกจ่ายครบทุกกองทุนหลัก',
      subtitle: 'Multi-Fund e-Claim (UC • CGD • SSO)',
      items: [
        'สปสช. (UC): OP-Anywhere, OP-AE/UCEP, OP-Refer, PPFS, IPD (DRG/RW) และกองทุนเฉพาะทาง',
        'กรมบัญชีกลาง (สิทธิข้าราชการ): ส่งเบิกตรง OP/IP, ระบบ CSCD / OCPA',
        'ประกันสังคม (SSO): ส่งเบิกค่ารักษาและติดตามผลการอนุมัติครบวงจร',
      ],
    },
    {
      num: '03',
      icon: FileCheck2,
      title: 'Pre-Audit 16 แฟ้ม & จัดการเคสติด C',
      subtitle: 'Validation & Reject Management',
      items: [
        'ตรวจสอบความครบถ้วนของข้อมูล 16 แฟ้มและเงื่อนไขกองทุนก่อนส่งเคลม',
        'แจ้งเตือนรายการผิดพลาดและติดเงื่อนไข C กองทุนล่วงหน้า',
        'บริหารจัดการการแก้ไขข้อมูล ส่งเคลมซ้ำ และยื่นอุทธรณ์อย่างเป็นระบบ',
      ],
    },
    {
      num: '04',
      icon: BarChart3,
      title: 'ติดตาม REP / STM & BI Dashboard',
      subtitle: 'Reimbursement Analytics & Reporting',
      items: [
        'แดชบอร์ดภาพรวมการเบิกจ่ายแบบ Real-time แยกตามกองทุนและแผนก',
        'นำเข้าและกระทบยอดผลตอบกลับ REP / STM พร้อมติดตามยอดค้างรับ',
        'ส่งออกรายงานสรุปผลการเบิกจ่ายเป็นไฟล์ Excel และ PDF ได้ทันที',
      ],
    },
    {
      num: '05',
      icon: RefreshCw,
      title: 'เชื่อมต่อ HIS & Catalog มาตรฐาน',
      subtitle: 'HIS Integration & Catalog API',
      items: [
        'เชื่อมต่อและดึงข้อมูลการรักษาจากฐานข้อมูล HIS อัตโนมัติ',
        'ซิงค์รหัสยามาตรฐานผ่าน Drug Catalog API',
        'ซิงค์รหัสตรวจทางห้องปฏิบัติการผ่าน Lab Catalog API ให้ตรงเกณฑ์กองทุน',
      ],
    },
    {
      num: '06',
      icon: ShieldCheck,
      title: 'ประเมินเวชระเบียน (MRA) & ความปลอดภัย',
      subtitle: 'MRA Support & Enterprise Security',
      items: [
        'สนับสนุนการตรวจสอบและประเมินคุณภาพเวชระเบียน (Medical Record Assessment)',
        'กำหนดสิทธิ์ผู้ใช้งานตามบทบาทหน้าที่ (Role-Based Access Control)',
        'บันทึก Audit Log การใช้งานครบถ้วน พร้อมระบบสำรองข้อมูลและความปลอดภัยระดับองค์กร',
      ],
    },
  ];

  return (
    <div className="pt-10 sm:pt-12 border-t border-[#E5EAF2]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
        <div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#0866F5] bg-blue-50 px-3 py-1 rounded-full mb-2">
            VITANIX CLAIM COMPLETE MODULES
          </span>
          <RevealText
            as="h3"
            text="ครบทุกฟังก์ชันการเบิกจ่ายค่ารักษาพยาบาลในระบบเดียว"
            finalColor="#17233F"
            className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#17233F] tracking-tight"
          />
        </div>
        <p className="text-xs sm:text-sm text-[#64748B] max-w-md">
          สรุปโครงสร้างความสามารถหลักทั้ง 6 กลุ่มโมดูล ครอบคลุมตั้งแต่จุดตรวจสอบสิทธิหน้างานจนถึงการรับยอดชดเชย STM
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {modules.map((mod) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.num}
              className="rounded-[20px] bg-[#F8FAFD] hover:bg-white border border-[#E5EAF2] hover:border-[#0866F5]/40 p-5 sm:p-6 shadow-2xs hover:shadow-[0_14px_30px_rgba(8,102,245,0.08)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-blue-100 text-[#0866F5] flex items-center justify-center shadow-2xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-bold text-[#0866F5] bg-blue-50 px-2.5 py-0.5 rounded-full">
                    {mod.num}
                  </span>
                </div>
                <h4 className="text-base font-bold text-[#17233F] leading-snug">{mod.title}</h4>
                <p className="text-[11px] font-medium text-[#13A8E8] mt-0.5 mb-3">{mod.subtitle}</p>
                <ul className="space-y-2">
                  {mod.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-[#64748B] leading-relaxed"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0866F5] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
