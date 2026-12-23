// Edit this file to update the project pages (/work/...).
export type SceneKind = 'portal' | 'navigate' | 'kineo' | 'bulk' | 'errors' | 'sync' | 'telemetry';

export interface Section {
  id?: string;
  title: string;
  scene?: SceneKind;                          // illustration shown above the points
  points: { title: string; detail: string }[];
}
export interface Study {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  scene: SceneKind;
  facts: { label: string; value: string }[];
  link?: { label: string; href: string };
  sections: Section[];
}

export const studies: Study[] = [
  {
    slug: 'upload-portal',
    name: 'Upload Portal',
    headline: 'One private link, from a parent’s phone to the clinic’s records',
    summary:
      'The Vancouver Infant Development Program assesses babies from short videos that parents film at home. The files were often too large to email. I designed and built a portal that collects each video and files it for the clinic.',
    scene: 'portal',
    facts: [
      { label: 'Role', value: 'Designer and developer' },
      { label: 'Client', value: 'Developmental Disabilities Association' },
      { label: 'Built with', value: 'Next.js, TypeScript, Microsoft 365' },
      { label: 'Status', value: 'In use with families since summer 2026' },
    ],
    link: { label: 'See it on fenna.tech', href: 'https://fenna.tech/apps/upload' },
    sections: [
      {
        title: 'For families',
        points: [
          { title: 'Nothing to install', detail: 'The link opens in any browser on a phone or computer. There is no account to create.' },
          { title: 'Large videos survive bad connections', detail: 'Videos of up to 4 GB upload in pieces, so a dropped connection doesn’t mean starting over.' },
          { title: 'One link, one video', detail: 'Each link is single-use and time-limited, and it stops working once the upload finishes.' },
        ],
      },
      {
        title: 'For the clinic',
        points: [
          { title: 'Files name themselves', detail: 'Names come from the child’s details, the date recorded and their age in weeks, calculated from the due date.' },
          { title: 'The spreadsheet stays current', detail: 'The clinic’s own Excel workbook drives the child picker. After an upload, the portal stamps the date received and moves the row to the done sheet.' },
          { title: 'Files stay in their storage', detail: 'Videos go straight into the clinic’s OneDrive and SharePoint, and staff get an email with a direct link.' },
          { title: 'A console for non-developers', detail: 'Approved Microsoft work accounts can create or schedule links, track their status and choose who is notified.' },
        ],
      },
    ],
  },
  {
    slug: 'navigatemyday',
    name: 'NavigateMyDay',
    headline: 'A calendar that knows how to get there',
    summary:
      'A native iPhone app that links calendar events to places, works out when to leave and starts directions in one tap. It’s for clinicians on the road, and for people who need some help getting where they’re going.',
    scene: 'navigate',
    facts: [
      { label: 'Role', value: 'Founder, designer and developer' },
      { label: 'Platform', value: 'iPhone, with widgets, CarPlay and Siri' },
      { label: 'Built with', value: 'SwiftUI, SwiftData, EventKit, MapKit, WidgetKit, App Intents' },
      { label: 'Status', value: 'App Store release on January 1, 2027' },
    ],
    link: { label: 'See it on the App Store', href: 'https://apps.apple.com/app/id6835274245' },
    sections: [
      {
        title: 'On the move',
        points: [
          { title: 'Events become destinations', detail: 'It connects Apple, Google and Microsoft calendars and links each event to a saved place.' },
          { title: 'It says when to leave', detail: 'The next stop shows a leave-by time based on travel time, with a reminder before you need to go.' },
          { title: 'Directions in your maps app', detail: 'One tap hands the destination to Apple Maps or Google Maps, so nobody retypes an address.' },
          { title: 'Hands-free in the car', detail: 'CarPlay lists the next event and saved places. Saying “Next stop” to Siri starts directions.' },
        ],
      },
      {
        title: 'Assisted Care',
        points: [
          { title: 'A caregiver sets up the day', detail: 'They share a group by code or QR, choose the places that matter and publish a day sheet for the person they support.' },
          { title: 'One thing at a time', detail: 'The person sees what’s next, when to leave and one large button that takes them there.' },
          { title: 'Quick check-ins', detail: 'A check-in tells caregivers that everything is fine. Group membership can be restored after a reinstall.' },
        ],
      },
    ],
  },
  {
    slug: 'kineo',
    name: 'kineō',
    headline: 'Notes and invoicing for physiotherapists who work alone',
    summary:
      'Most clinic software is built for clinics with many practitioners. A physiotherapist working alone mostly needs to write the note and send the invoice, so kineō does those two things and leaves out the rest.',
    scene: 'kineo',
    facts: [
      { label: 'Role', value: 'Founder, designer and developer' },
      { label: 'Platform', value: 'Mac, Windows, Linux and iPhone' },
      { label: 'Built with', value: 'TypeScript, React, React Native, Tauri, Supabase, PowerSync' },
      { label: 'Status', value: 'Public beta' },
    ],
    link: { label: 'See it on fenna.tech', href: 'https://fenna.tech/apps/kineo' },
    sections: [
      {
        title: 'The product',
        points: [
          { title: 'It starts with a question', detail: '“Who are you seeing?” is the home screen. It also shows visits ready to invoice and invoices waiting on payment.' },
          { title: 'Fast visit notes', detail: 'Type, dictate, tap common findings or start from a copy of the last note.' },
          { title: 'Invoices that can’t drift', detail: 'An invoice can cover several visits and moves from draft to sent to paid. Once it’s sent, the record is locked.' },
        ],
      },
      {
        id: 'sync',
        title: 'Offline first',
        scene: 'sync',
        points: [
          { title: 'The local database comes first', detail: 'Every read and write goes to SQLite on the device. PowerSync syncs it with Postgres in the background.' },
          { title: 'The server settles conflicts', detail: 'If two devices create the same invoice number while offline, the server decides which one keeps it.' },
        ],
      },
      {
        title: 'How it’s built',
        points: [
          { title: 'One core, three apps', detail: 'The desktop app, phone app and website share one TypeScript monorepo. Invoice maths, validation and sync logic live in a single package.' },
          { title: 'No floating-point money', detail: 'Amounts are stored as integer cents and tax as basis points.' },
          { title: 'Security in the database', detail: 'Row-level security covers every table. Triggers enforce locking and invoice numbering, and pgTAP tests check both.' },
          { title: 'Private by default', detail: 'Patient details never appear in logs or error messages, and test data is always made up.' },
          { title: 'Agents write, I review', detail: 'Claude and Gemini agents split work into Linear tickets and review each other’s pull requests. I do the final review and merge.' },
        ],
      },
    ],
  },
  {
    slug: 'veloce',
    name: 'Veloce',
    headline: 'Faster quotes for a Salesforce sales team',
    summary:
      'During a three-month internship I worked on a client’s Salesforce platform, mostly on CPQ (configure, price, quote). The goal was to get salespeople from a blank quote to a finished one with less waiting.',
    scene: 'bulk',
    facts: [
      { label: 'Role', value: 'Software engineer, internship' },
      { label: 'When', value: 'July to September 2025' },
      { label: 'Built with', value: 'Salesforce CPQ, Angular, CSS' },
      { label: 'Result', value: 'Line item editing about 3× faster' },
    ],
    sections: [
      {
        title: 'The quote editor',
        points: [
          { title: 'Edit many lines at once', detail: 'Users could only change quote line items one at a time. Bulk editing made that roughly 3× faster.' },
          { title: 'Less waiting between clicks', detail: 'I fixed several bugs that made the editor sluggish, which shortened the time it takes to finish a quote.' },
          { title: 'Changes people used', detail: 'I worked with the client’s project manager and our engineers to make sure the team took up the new tools.' },
        ],
      },
      {
        id: 'errors',
        title: 'Errors in plain language',
        scene: 'errors',
        points: [
          { title: 'Before', detail: 'A failed save showed a raw stack trace that meant nothing to the person quoting.' },
          { title: 'After', detail: 'The message says what went wrong and how to fix it, in words the user knows.' },
        ],
      },
    ],
  },
];
