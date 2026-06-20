# Implementation Plan - Redesign for Klinik Medic Prime Seksyen 15 Shah Alam

This plan details the complete redesign and rebranding of the existing healthcare website (originally built for Klinik Dr Siti dan Rakan-Rakan) into a premium, professional corporate healthcare website for **Klinik Medic Prime Seksyen 15 Shah Alam**.

The transformation will replace all branding, metadata, locations, contact information, hours, color schemes, and service lists with the professional, authoritative Medic Prime identity.

---

## User Review Required

> [!IMPORTANT]
> **Single Location Refactoring:** The original site was designed for 2 branches (Puchong Permai and Puchong Utama). The new brand has only **one** clinic branch in Seksyen 15, Shah Alam. We will refactor all navigation links, footer, and contact/branch selectors to focus purely on this single, premier facility.

> [!WARNING]
> **Third-Party Integrations:** The original site used a Booking widget and an Elfsight Google Reviews widget which are hardcoded to the old clinic's accounts. Since no new widget IDs are provided, we will:
> 1. Direct the booking buttons to WhatsApp / Direct Contact.
> 2. Replace the Elfsight widget with a beautiful, custom local Testimonials carousel/grid featuring corporate, occupational health, and family patient feedback.

---

## Open Questions

> [!NOTE]
> * **Logo Image:** Since no physical image asset is provided for the Medic Prime logo, we will implement a clean, premium inline SVG logo (representing a medical shield and monogram) that scales beautifully across all viewports.
> * **Yezza Booking URL:** If there is a new Yezza booking link, please let us know. Otherwise, we will default all booking actions to initiate WhatsApp/Phone communication directly for maximum conversion.

---

## Proposed Changes

### Styling & Theme Configuration

#### [MODIFY] [tailwind.config.js](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/tailwind.config.js)
- Extend theme colors to support the new Medic Prime color system:
  - `primary`: `#0F4C81` (Classic Corporate Blue)
  - `secondary`: `#00A6A6` (Modern Teal/Cyan)
  - `accent`: `#2ECC71` (Vibrant Healthy Green)
  - `neutral-gray`: White and light grey shades

#### [MODIFY] [index.css](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/src/index.css)
- Replace all purple/red color variables, gradients, and custom components with the new primary/secondary theme configurations.
- Update custom scrollbars and button classes to use corporate blue/teal styles.

---

### Core Data & Utilities

#### [MODIFY] [whatsapp.js](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/src/utils/whatsapp.js)
- Replace the main WhatsApp number with the new Klinik Medic Prime number: `60162494122` (016-2494 122).
- Remove multi-branch logic and default all targets to the main clinic.

#### [MODIFY] [whatsapp.js](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/api/whatsapp.js)
- Update serverless redirect function to use the new number `60162494122`.

---

### Layout & Page Shell

#### [MODIFY] [index.html](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/index.html)
- Replace Title, Description, and Keywords with corporate healthcare information targeting Shah Alam.
- Update canonical links and OpenGraph metadata tags.
- Update JSON-LD Structured Data to represent `Klinik Medic Prime Seksyen 15 Shah Alam` as a `MedicalClinic` with the correct address, owner (Dato' Dr. Simon Mariasusai), phone number, and operating hours.

#### [MODIFY] [Navbar.jsx](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/src/components/Navbar.jsx)
- Replace "KLINIK DR SITI" brand texts and assets with the new "Klinik Medic Prime" logo and subtitle.
- Refactor links to remove branch dropdown and instead feature:
  - `Utama` (Home)
  - `Tentang Kami` (About)
  - `Perkhidmatan` (Services dropdown/scroll)
  - `Hubungi & Lokasi` (Contact)
- Update colors to corporate blue/teal.

#### [MODIFY] [Footer.jsx](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/src/components/Footer.jsx)
- Replace all brand texts, address, phone numbers, and operating hours with the new details.
- Clean up multi-branch layout and present the single Shah Alam facility.
- Style with corporate gradients and links.

---

### Landing Page Components

#### [MODIFY] [Hero.jsx](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/src/components/Hero.jsx)
- Update text overlays for Scene 1, 2, and 3:
  - **Scene 1 (Welcome):** "Welcome to Klinik Medic Prime Seksyen 15 Shah Alam"
  - **Scene 2 (Excellence):** "Trusted Primary Care & Occupational Health Provider"
  - **Scene 3 (CTA):**
    - Headline: "Comprehensive Healthcare For Individuals, Families & Businesses"
    - Subheadline: "Providing trusted primary healthcare, occupational health services, medical screenings, diagnostics and preventive care in Shah Alam."
- Style action buttons with the primary blue and green accents.

#### [MODIFY] [About.jsx](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/src/components/About.jsx)
- Rewrite content to present a professional corporate and family care center.
- Focus on Primary Care, Occupational Health, Preventive Healthcare, Medical Screening, and Corporate Healthcare Support.
- Update stats: "5,000+ Pesakit", "15+ Tahun Pengalaman", "1 Cawangan", "6 Hari Operasi" (Closed on Saturday).
- Highlight "Why Choose Us" features:
  - PMCare Panel Clinic
  - Experienced Medical Team
  - X-Ray & ECG Services
  - Occupational Health Expertise
  - Wheelchair Friendly Facilities
  - Comprehensive Family Healthcare

#### [MODIFY] [Services.jsx](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/src/components/Services.jsx)
- Fully rebuild the categories and services list to include:
  - **Rawatan Umum (General Consultation & Chronic Diseases):** General Consultation, Chronic Disease Management (Diabetes, Hypertension, Cholesterol, Gout)
  - **Saringan & Kesihatan Pekerjaan (Corporate & Occupational Health):** Occupational Health Services, FOMEMA Screening, Medical Check-Up (Employment, University, Corporate, Foreign Worker)
  - **Diagnostik & Pencegahan (Diagnostics & Immunization):** X-Ray Diagnostics, ECG Cardiac Screening, Vaccination Services (Typhoid, Tetanus, Influenza)
  - **Keluarga (Family & Paediatric Care):** Paediatric Care, Antenatal Care, Circumcision
- Update modal view, prices, and booking hooks to match.

#### [MODIFY] [Doctors.jsx](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/src/components/Doctors.jsx)
- Rebuild list of doctors to feature **Dato' Dr. Simon Mariasusai** as Owner / Medical Director.
- Focus cards on corporate and professional medical expertise (Occupational Health Physician, Experienced General Practitioner).
- Remove old doctors and operations managers.

#### [MODIFY] [Branches.jsx](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/src/components/Branches.jsx)
- Refactor the component from a multi-branch layout to a single detailed **Our Location (Lokasi Kami)** showcase.
- Embed map pointing to Dataran Otomobil Seksyen 15 Shah Alam.
- Present address, phone, WhatsApp link, and operating hours.

#### [MODIFY] [Testimonials.jsx](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/src/components/Testimonials.jsx)
- Replace the Elfsight widget with a beautiful custom Testimonials grid/carousel containing 4 premium corporate/family customer reviews.
- Update ratings details and the link to Google Reviews.

#### [MODIFY] [Contact.jsx](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/src/components/Contact.jsx)
- Remove branch selection inputs from the form (default to Seksyen 15).
- Update contact details with address, phone, email, and operating hours exactly as provided.

#### [MODIFY] [WhatsAppButton.jsx](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/src/components/WhatsAppButton.jsx)
- Update tooltip text to refer to "Klinik Medic Prime" instead of "Klinik Dr Siti".

#### [MODIFY] [PDPANoticePage.jsx](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/src/components/legal/PDPANoticePage.jsx)
- Update brand names to "Klinik Medic Prime Seksyen 15 Shah Alam".

#### [MODIFY] [PrivacyPolicyPage.jsx](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/src/components/legal/PrivacyPolicyPage.jsx)
- Update brand names to "Klinik Medic Prime Seksyen 15 Shah Alam".

#### [MODIFY] [TermsAndConditionsPage.jsx](file:///c:/Users/Dell/KLINIK_MEDIC_PRIME/src/components/legal/TermsAndConditionsPage.jsx)
- Update brand names to "Klinik Medic Prime Seksyen 15 Shah Alam".

---

## Verification Plan

### Automated Tests
- Run `npm run build` or `vite build` to ensure the project compiles without TypeScript/JSX syntax errors or missing import/export links.

### Manual Verification
- Check all routes: `/`, `/about`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, and `/pdpa-notice`.
- Verify the responsiveness and rendering of the new inline SVG logo.
- Test form validation on the Contact form.
- Verify that clicking WhatsApp buttons correctly constructs the link targeting `60162494122`.
- Inspect the webpage Source/Metadata to confirm that no instances of "Klinik Dr Siti" remain.
