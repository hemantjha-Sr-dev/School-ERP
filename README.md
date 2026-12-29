# WeEducate School ERP

A school management web app for teachers and office staff: attendance, students, fees, notices and school information in one place.

> **Status: frontend demo.** There is no backend yet. All data is fictional sample data, and changes are saved only in your browser.

## Features

| Screen | What you can do |
|---|---|
| Home | See today's attendance by class, pending fees, latest notices and upcoming holidays |
| Attendance | Mark Present or Absent for Class 1 to 12, mark the rest present in one click, view a month report |
| Students | Search, filter by class, add, edit and remove |
| Fees | Track total, collected and pending amounts; switch a record between Paid and Pending |
| Notices | Post and remove notices |
| Exam dates, Holidays, School bus | Search, add, edit and remove |
| Syllabus | Subjects for each class group |

The layout also works on phones. **Reset demo data** in the sidebar brings back the sample data.

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS 4, shadcn/ui, React Router and Lucide icons.

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/hemantjha-Sr-dev/School-ERP.git
cd School-ERP
npm install
npm run dev        # http://localhost:3000
```

Sign in with any username and password.

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type check and create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

```
src/
├── config/        School name, logo and menu
├── components/
│   ├── ui/        shadcn/ui components
│   ├── shared/    DataTable, RecordPage, dialogs and other reusable parts
│   ├── layout/    Sidebar and page layouts
│   └── attendance/
├── pages/         One file per screen
├── data/          Sample data
├── lib/           Hooks and helper functions
├── styles/        Theme colors
└── types/         TypeScript types
```

## Customising

- **School name and logo:** `src/config/school.ts`
- **Colors:** `src/styles/global.css`
- **Menu:** `src/config/navigation.ts`
- **Sample data:** `src/data/index.ts` (press **Reset demo data** to see your changes)

## Deployment

`vercel.json` (Vercel) and `public/_redirects` (Netlify) are included so page links keep working after a refresh.

## Limitations

- Sign in does not check the password.
- Data is not shared between devices or users.
- Notices are not sent by SMS or message.
- Festival and exam dates are samples; check them against the school calendar.

## Roadmap

- Backend and database
- Real authentication with admin, teacher and parent roles
- Shared data and parent notifications

---

Designed and developed by Hemant.
