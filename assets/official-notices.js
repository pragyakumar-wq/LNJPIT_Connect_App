/**
 * LNJPIT Connect — Official Notices Feed (LNJPIT Chapra + BEU Patna)
 * Sourced from:
 *  - https://www.lnjpitchapra.ac.in/category/notices/
 *  - https://beu-bih.ac.in/notification
 */
(function (global) {
  'use strict';

  const LNJPIT_URL = 'https://www.lnjpitchapra.ac.in/category/notices/';
  const BEU_URL = 'https://beu-bih.ac.in/notification';

  const OFFICIAL_NOTICES = [
    // --- BEU Patna Official Notifications ---
    {
      noticeKey: 'beu-2026-12-15-mtech-merit',
      source: 'BEU',
      category: 'Academic',
      dateLabel: '15 Dec 2026',
      sortTs: Date.parse('2026-12-15T12:00:00+05:30'),
      title: 'Provisional Merit List of M. Tech (2024–26 Batch) Toppers',
      body: 'Notification regarding the provisional merit list of M. Tech for the 2024–26 batch of toppers (objection deadline till 22 Dec 2026, 4 PM).',
      url: BEU_URL
    },
    {
      noticeKey: 'beu-2026-12-14-btech-merit',
      source: 'BEU',
      category: 'Academic',
      dateLabel: '14 Dec 2026',
      sortTs: Date.parse('2026-12-14T12:00:00+05:30'),
      title: 'Provisional Merit List of B. Tech (2022–26 Batch) Toppers',
      body: 'Notification regarding the provisional merit list of B. Tech for the 2022–26 batch of toppers (objection deadline till 22 Dec 2026, 4 PM).',
      url: BEU_URL
    },
    {
      noticeKey: 'beu-2026-12-14-mba-merit',
      source: 'BEU',
      category: 'Academic',
      dateLabel: '14 Dec 2026',
      sortTs: Date.parse('2026-12-14T11:00:00+05:30'),
      title: 'Provisional Merit List of MBA (2023–25 Batch) Toppers',
      body: 'Notification regarding the provisional merit list of MBA for the 2023–25 batch of toppers (objection deadline till 22 Dec 2026, 4 PM).',
      url: BEU_URL
    },

    // --- LNJPIT Chapra Official Notices ---
    {
      noticeKey: 'lnjpit-2026-12-03-umang-2027',
      source: 'LNJPIT',
      category: 'General',
      dateLabel: '03 Dec 2026',
      sortTs: Date.parse('2026-12-03T12:00:00+05:30'),
      title: 'Umang 2027 Notice',
      body: 'Official notice regarding Umang 2027 campus cultural and sports festival at LNJPIT Chapra.',
      url: LNJPIT_URL
    },
    {
      noticeKey: 'lnjpit-2026-11-28-ptm',
      source: 'LNJPIT',
      category: 'General',
      dateLabel: '28 Nov 2026',
      sortTs: Date.parse('2026-11-28T12:00:00+05:30'),
      title: 'Notice for Parents Teacher Meeting',
      body: 'Official schedule and guidelines for the Parents Teacher Meeting at LNJPIT Chapra.',
      url: LNJPIT_URL
    },
    {
      noticeKey: 'lnjpit-2026-11-24-reg-1st-3rd',
      source: 'LNJPIT',
      category: 'Academic',
      dateLabel: '24 Nov 2026',
      sortTs: Date.parse('2026-11-24T14:00:00+05:30'),
      title: 'Registration Notice for 1st and 3rd Semester Students',
      body: 'Important university registration notice for 1st and 3rd semester students at LNJPIT Chapra.',
      url: LNJPIT_URL
    },
    {
      noticeKey: 'lnjpit-2026-11-24-rev-1st-midsem',
      source: 'LNJPIT',
      category: 'Exam',
      dateLabel: '24 Nov 2026',
      sortTs: Date.parse('2026-11-24T13:00:00+05:30'),
      title: 'Revised Schedule for 1st Semester Midsem Exam',
      body: 'Updated mid-semester examination schedule for 1st semester B. Tech students.',
      url: LNJPIT_URL
    },
    {
      noticeKey: 'lnjpit-2026-11-24-rev-3rd-exam',
      source: 'LNJPIT',
      category: 'Exam',
      dateLabel: '24 Nov 2026',
      sortTs: Date.parse('2026-11-24T12:00:00+05:30'),
      title: 'Revised Schedule of 3rd Semester Exam',
      body: 'Revised examination datesheet for 3rd semester students at LNJPIT Chapra.',
      url: LNJPIT_URL
    },
    {
      noticeKey: 'lnjpit-2026-11-18-6th-prac',
      source: 'LNJPIT',
      category: 'Exam',
      dateLabel: '18 Nov 2026',
      sortTs: Date.parse('2026-11-18T14:00:00+05:30'),
      title: 'Program for Practical Exam of 6th Semester',
      body: 'Practical examination program for 6th semester students.',
      url: LNJPIT_URL
    },
    {
      noticeKey: 'lnjpit-2026-11-18-1st-midsem',
      source: 'LNJPIT',
      category: 'Exam',
      dateLabel: '18 Nov 2026',
      sortTs: Date.parse('2026-11-18T12:00:00+05:30'),
      title: 'Midsem Schedule for 1st Semester',
      body: 'Mid-semester exam timetable published for 1st semester students.',
      url: LNJPIT_URL
    },
    {
      noticeKey: 'lnjpit-2026-11-18-3rd-midsem',
      source: 'LNJPIT',
      category: 'Exam',
      dateLabel: '18 Nov 2026',
      sortTs: Date.parse('2026-11-18T11:00:00+05:30'),
      title: 'Midsem Schedule for 3rd Semester',
      body: 'Mid-semester exam timetable published for 3rd semester students.',
      url: LNJPIT_URL
    },

    // --- BEU Patna Academic & Exam Notices ---
    {
      noticeKey: 'beu-2026-11-17-1st-sem-sched',
      source: 'BEU',
      category: 'Academic',
      dateLabel: '17 Nov 2026',
      sortTs: Date.parse('2026-11-17T15:00:00+05:30'),
      title: 'Revised Academic Schedule for 1st Semester (Batch 2026–2030)',
      body: 'Revised academic schedule for 1st Semester B. Tech (2026–2030 Batch) & B. Arch (2026–2031 Batch) for academic year 2026–27.',
      url: BEU_URL
    },
    {
      noticeKey: 'beu-2026-11-17-reg-2026-30',
      source: 'BEU',
      category: 'Academic',
      dateLabel: '17 Nov 2026',
      sortTs: Date.parse('2026-11-17T14:00:00+05:30'),
      title: 'Registration Form for Batch 2026–30 Students',
      body: 'Official BEU Patna university registration form notice for newly admitted Batch 2026–30 students.',
      url: BEU_URL
    },
    {
      noticeKey: 'beu-2026-11-17-reg-2025-29-le',
      source: 'BEU',
      category: 'Academic',
      dateLabel: '17 Nov 2026',
      sortTs: Date.parse('2026-11-17T13:30:00+05:30'),
      title: 'Registration Form for Batch 2025–29 LE Candidates',
      body: 'Official BEU Patna university registration form notice for Lateral Entry (2025–29) candidates.',
      url: BEU_URL
    },
    {
      noticeKey: 'beu-2026-11-17-3rd-sem-sched',
      source: 'BEU',
      category: 'Academic',
      dateLabel: '17 Nov 2026',
      sortTs: Date.parse('2026-11-17T13:00:00+05:30'),
      title: 'Revised Academic Schedule for 3rd Semester (Batch 2025–2029)',
      body: 'Revised academic schedule for 3rd Semester B. Tech (2025–2029 Batch) & B. Arch (2025–2030 Batch) for 2026–27.',
      url: BEU_URL
    },
    {
      noticeKey: 'beu-2026-11-17-5th-sem-sched',
      source: 'BEU',
      category: 'Academic',
      dateLabel: '17 Nov 2026',
      sortTs: Date.parse('2026-11-17T12:00:00+05:30'),
      title: 'Academic Schedule for 5th Semester (Batch 2024–2028)',
      body: 'Academic schedule for 5th Semester B. Tech (2024–2028 Batch) & B. Arch (2024–2029 Batch) for 2026–27.',
      url: BEU_URL
    },
    {
      noticeKey: 'beu-2026-11-12-6th-prac',
      source: 'BEU',
      category: 'Exam',
      dateLabel: '12 Nov 2026',
      sortTs: Date.parse('2026-11-12T12:00:00+05:30'),
      title: 'B. Tech 6th Semester Examination 2026 — Sessional/Practical Schedule',
      body: 'Official BEU Patna sessional and practical examination schedule for B. Tech 6th Semester 2026.',
      url: BEU_URL
    },
    {
      noticeKey: 'lnjpit-2026-11-05-4th-prac',
      source: 'LNJPIT',
      category: 'Exam',
      dateLabel: '05 Nov 2026',
      sortTs: Date.parse('2026-11-05T12:00:00+05:30'),
      title: 'Program for Practical Exam for 4th Semester',
      body: 'Practical exam program for 4th semester students at LNJPIT Chapra.',
      url: LNJPIT_URL
    },
    {
      noticeKey: 'lnjpit-2026-10-29-midsem-notice',
      source: 'LNJPIT',
      category: 'Exam',
      dateLabel: '29 Oct 2026',
      sortTs: Date.parse('2026-10-29T12:00:00+05:30'),
      title: 'Notice Regarding Midsem Exam of 1st and 3rd Semester Students',
      body: 'General instructions regarding mid-semester examination for 1st and 3rd semester students.',
      url: LNJPIT_URL
    },
    {
      noticeKey: 'beu-2026-10-26-4th-old-prog',
      source: 'BEU',
      category: 'Exam',
      dateLabel: '26 Oct 2026',
      sortTs: Date.parse('2026-10-26T12:00:00+05:30'),
      title: 'B. Tech 4th Semester Examination 2026 (Old) Programme',
      body: 'Official BEU examination programme for B. Tech 4th Semester (Old Course) 2026.',
      url: BEU_URL
    },
    {
      noticeKey: 'beu-2026-10-22-4th-prog',
      source: 'BEU',
      category: 'Exam',
      dateLabel: '22 Oct 2026',
      sortTs: Date.parse('2026-10-22T12:00:00+05:30'),
      title: 'B. Tech & B. Arch 4th Semester Examination 2026 Programme',
      body: 'Official BEU examination programme for B. Tech & B. Arch 4th Semester 2026.',
      url: BEU_URL
    },
    {
      noticeKey: 'lnjpit-2026-10-10-4th-form',
      source: 'LNJPIT',
      category: 'Exam',
      dateLabel: '10 Oct 2026',
      sortTs: Date.parse('2026-10-10T12:00:00+05:30'),
      title: 'Notice Regarding Form Filling of 4th Semester',
      body: 'Official college notice for 4th semester examination form filling at LNJPIT Chapra.',
      url: LNJPIT_URL
    },
    {
      noticeKey: 'beu-2026-09-07-anti-ragging',
      source: 'BEU',
      category: 'General',
      dateLabel: '07 Sep 2026',
      sortTs: Date.parse('2026-09-07T12:00:00+05:30'),
      title: 'National Ragging Prevention Programme — BEU Committee & Squad',
      body: 'Contact details of the Anti-Ragging Committee & Squad of Bihar Engineering University, Patna.',
      url: BEU_URL
    }
  ];

  global.LNJPIT_OFFICIAL_NOTICES = {
    lnjpitUrl: LNJPIT_URL,
    beuUrl: BEU_URL,
    items: OFFICIAL_NOTICES
  };
})(window);
