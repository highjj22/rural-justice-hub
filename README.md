# Since your service relies on a phygital (assisted offline) model where community center...

Since your service relies on a phygital (assisted/offline) model where community center operators, CSC leads, or field agents enter details on behalf of low-income citizens, your web platform serves two main audiences:

The Field/Kiosk Portal: Used by village operators and field agents for ultra-fast client intake and case tracking.

The Public/Impact Site: Used by pro-bono lawyers, NGOs, donors, and government partners to view impact, sign up to take cases, or fund operations.

Here is the complete UI/UX blueprint for the web platform:

1. Information Architecture & Page Map2. Field Portal UX: CSC Kiosk & Agent InterfaceGoal: Zero friction, ultra-low load times, support for poor internet connectivity, and multi-language support.Key UX Principles for Field AgentsOffline-First Storage: Local sync so agents can collect case data in remote areas without signal and auto-upload when reconnected.Large Touch Targets: Optimized for low-cost Android tablets, touchscreen kiosks, and basic laptops.Audio/Voice Native: Allows agents to record the citizen’s verbal statement directly into the system, auto-generating a summary using speech-to-text.Layout & Wireframe BreakdownScreen A: Quick Case Intake DashboardLanguage Toggle (Top Right): Instant switcher between Hindi, regional languages, and English.Citizen Profile Input:Identifier: Aadhaar / Ration Card / Mobile Number (or Proxy Mobile Number).Basic Details: Name, Village/Panchayat ID, Income Bracket verification.Voice-to-Text Grievance Recorder:Prominent Red Mic Button ("बोलकर समस्या दर्ज करें").System records up to

laptops.audio
System records up to 3 minutes of regional speech and auto-tags key legal topics (e.g., Land Dispute, Wage Theft, Domestic Issue).Document Scanner Widget:Integrated webcam/tablet camera tool with auto-edge detection to capture paper notices, land records, or ID cards.Screen B: Case Tracker & Status CardVisual Status Stepper: Simple color-coded progress tracker for the citizen to view on screen:Submitted ➔ Advocate Assigned ➔ In Court / Mediation ➔ ResolvedSMS & Voice Blast Trigger: One-click button for the agent to send an automated voice SMS (in the local dialect) to the citizen's basic phone with their case update.3. Public Landing Page UX: Investors & Legal NetworkGoal: Build immediate credibility, highlight last-mile social impact, and onboard pro-bono advocates.Section-by-Section Design LayoutPage SectionCore Elements & Visual UXKey CTA (Call to Action)Hero SectionBold headline ("Zero-Phone Legal Access for India's Unconnected"), video background showing a village kiosk agent helping a citizen."Partner as an Agent" / "Join as a Lawyer"Live Impact CounterMinimalist data counters: Total Villages Covered, Cases Resolved, Pro-Bono Hours Logged, Average Resolution Time.Live Map ViewHow It Works (3 Steps)Step 1: Citizen visits CSC Kiosk.Step 2: AI & Field Agent log grievance.Step 3: Top lawyer takes the case.Interactive Demo VideoLawyer Network PortalFilterable case board by domain (Property, Labor, Civil Rights) for lawyers looking to take on pro-bono cases."Take a Pro-Bono Case"Trust & PartnersLogos of District Legal Services Authorities (DLSA), partner CSCs, and funding organizations.Partnership Form4. Visual Design System (Design Tokens)Color Palette:Primary (Trust & Law): Deep Navy Blue (#0F172A) — conveys authority and stability.Secondary (Grassroots Energy): Warm Saffron / Terracotta (#EA580C) — approachable, community-focused.Background & Cards: Clean Off-White (#F8FAFC) with High-Contrast Text (#1E293B) for outdoor visibility under sunlight.Status Colors:

Time dot Live: premium domain name (Buy now) - time.live
success Green (#16A34A), Pending Yellow (#CA8A04), Action Required Red (#DC2626).

Typography:

Inter / Noto Sans — supports Hindi and regional scripts without layout breaks.

UI Components:

Large, high-contrast buttons with explicit icon labels (e.g., Mic, Camera, Print Receipt).

5. Key UX Wireframe Prototype (Mental Model)

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/65ca6895-a5b2-4f27-86aa-857103c5ee35).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
