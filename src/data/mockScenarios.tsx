import type { WizardStep } from '../components/StepperWizard';

// ---------------------------------------------------------------------------
// Dataset 1: Flight Ticket Booking (4 steps) — AeroVista Airlines
// ---------------------------------------------------------------------------

export type CabinClass = 'Economy' | 'Premium Economy' | 'Business' | 'First Class';
export type SeatPreference = 'Window' | 'Middle' | 'Aisle';

export interface FlightBookingValues {
  origin: string;
  destination: string;
  departureDate: string;
  cabinClass: CabinClass | '';
  fullName: string;
  passportId: string;
  contactEmail: string;
  seatPreference: SeatPreference;
  extraBaggage: boolean;
}

export const FLIGHT_BOOKING_INITIAL_VALUES: FlightBookingValues = {
  origin: '',
  destination: '',
  departureDate: '',
  cabinClass: 'Economy',
  fullName: '',
  passportId: '',
  contactEmail: '',
  seatPreference: 'Window',
  extraBaggage: false,
};

export interface RouteCityOption {
  code: string;
  city: string;
  country: string;
  regionGroup: 'India' | 'International';
  hubName: string;
}

export const CABIN_CLASSES: { value: CabinClass; label: string }[] = [
  { value: 'Economy', label: 'Economy' },
  { value: 'Premium Economy', label: 'Premium Economy' },
  { value: 'Business', label: 'Business' },
  { value: 'First Class', label: 'First Class' },
];

export const AEROVISTA_CITIES: RouteCityOption[] = [
  // India Hubs
  {
    code: 'BLR',
    city: 'Bengaluru',
    country: 'India',
    regionGroup: 'India',
    hubName: 'Bengaluru — Kempegowda Intl (BLR)',
  },
  {
    code: 'BOM',
    city: 'Mumbai',
    country: 'India',
    regionGroup: 'India',
    hubName: 'Mumbai — Chhatrapati Shivaji Maharaj Intl (BOM)',
  },
  {
    code: 'DEL',
    city: 'New Delhi',
    country: 'India',
    regionGroup: 'India',
    hubName: 'New Delhi — Indira Gandhi Intl (DEL)',
  },
  {
    code: 'HYD',
    city: 'Hyderabad',
    country: 'India',
    regionGroup: 'India',
    hubName: 'Hyderabad — Rajiv Gandhi Intl (HYD)',
  },
  {
    code: 'MAA',
    city: 'Chennai',
    country: 'India',
    regionGroup: 'India',
    hubName: 'Chennai — Chennai Intl (MAA)',
  },
  {
    code: 'CCU',
    city: 'Kolkata',
    country: 'India',
    regionGroup: 'India',
    hubName: 'Kolkata — Netaji Subhas Chandra Bose Intl (CCU)',
  },
  {
    code: 'COK',
    city: 'Kochi',
    country: 'India',
    regionGroup: 'India',
    hubName: 'Kochi — Cochin Intl (COK)',
  },
  {
    code: 'GOX',
    city: 'Goa',
    country: 'India',
    regionGroup: 'India',
    hubName: 'Goa — Manohar Intl (GOX)',
  },
  {
    code: 'AMD',
    city: 'Ahmedabad',
    country: 'India',
    regionGroup: 'India',
    hubName: 'Ahmedabad — Sardar Vallabhbhai Patel Intl (AMD)',
  },
  {
    code: 'PNQ',
    city: 'Pune',
    country: 'India',
    regionGroup: 'India',
    hubName: 'Pune — Pune Airport (PNQ)',
  },
  {
    code: 'JAI',
    city: 'Jaipur',
    country: 'India',
    regionGroup: 'India',
    hubName: 'Jaipur — Jaipur Intl (JAI)',
  },
  // International Destinations
  {
    code: 'SIN',
    city: 'Singapore',
    country: 'Singapore',
    regionGroup: 'International',
    hubName: 'Singapore — Changi Airport (SIN)',
  },
  {
    code: 'DXB',
    city: 'Dubai',
    country: 'UAE',
    regionGroup: 'International',
    hubName: 'Dubai — Dubai Intl (DXB)',
  },
  {
    code: 'LHR',
    city: 'London',
    country: 'United Kingdom',
    regionGroup: 'International',
    hubName: 'London — Heathrow (LHR)',
  },
  {
    code: 'HND',
    city: 'Tokyo',
    country: 'Japan',
    regionGroup: 'International',
    hubName: 'Tokyo — Haneda (HND)',
  },
  {
    code: 'ZRH',
    city: 'Zurich',
    country: 'Switzerland',
    regionGroup: 'International',
    hubName: 'Zurich — Zurich Airport (ZRH)',
  },
  {
    code: 'FRA',
    city: 'Frankfurt',
    country: 'Germany',
    regionGroup: 'International',
    hubName: 'Frankfurt — Frankfurt Airport (FRA)',
  },
  {
    code: 'YYZ',
    city: 'Toronto',
    country: 'Canada',
    regionGroup: 'International',
    hubName: 'Toronto — Pearson Intl (YYZ)',
  },
  {
    code: 'SYD',
    city: 'Sydney',
    country: 'Australia',
    regionGroup: 'International',
    hubName: 'Sydney — Kingsford Smith (SYD)',
  },
];

const INDIA_CITIES = AEROVISTA_CITIES.filter((item) => item.regionGroup === 'India');
const INTERNATIONAL_CITIES = AEROVISTA_CITIES.filter(
  (item) => item.regionGroup === 'International',
);

export const SEAT_PREFERENCES: { value: SeatPreference; detail: string }[] = [
  { value: 'Window', detail: 'Adjacent to cabin window with exterior view' },
  { value: 'Middle', detail: 'Center cabin seat between aisle and window' },
  { value: 'Aisle', detail: 'Direct aisle access for easy cabin movement' },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSPORT_PATTERN = /^[A-Za-z0-9]{6,10}$/;

const inputBaseClass =
  'block w-full min-h-[42px] rounded-lg border bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-1';

const inputStateClass = (hasError: boolean): string =>
  hasError
    ? `${inputBaseClass} border-red-400 focus-visible:border-red-500`
    : `${inputBaseClass} border-slate-300 hover:border-slate-400 focus-visible:border-sky-600`;

export function getTodayLocalIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function findCityLabel(code: string): string {
  const match = AEROVISTA_CITIES.find((item) => item.code === code);
  return match ? `${match.city} (${match.code})` : code || '—';
}

export const flightBookingSteps: WizardStep<FlightBookingValues>[] = [
  {
    id: 'route-date',
    title: 'Route & Date',
    description:
      'Choose your AeroVista departure city, arrival city, travel date, and cabin class.',
    validate: (values) => {
      const errors: Record<string, string> = {};
      const today = getTodayLocalIsoDate();

      if (!values.origin) {
        errors.origin = 'Please select an origin city.';
      }

      if (!values.destination) {
        errors.destination = 'Please select a destination city.';
      } else if (values.origin && values.origin === values.destination) {
        errors.destination = 'Destination must be different from the origin city.';
      }

      if (!values.departureDate) {
        errors.departureDate = 'Please choose a departure date.';
      } else if (values.departureDate < today) {
        errors.departureDate = 'Departure date cannot be in the past.';
      }

      if (!values.cabinClass) {
        errors.cabinClass = 'Please select a cabin class.';
      }

      return errors;
    },
    render: ({ values, errors, updateField }) => {
      const today = getTodayLocalIsoDate();

      return (
        <div className="max-w-xl space-y-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="av-origin" className="block text-sm font-medium text-slate-800">
                Origin City <span className="text-red-600" aria-hidden="true">*</span>
              </label>
              <select
                id="av-origin"
                name="origin"
                value={values.origin}
                onChange={(e) => updateField('origin', e.target.value)}
                aria-required="true"
                aria-invalid={Boolean(errors.origin)}
                aria-describedby={errors.origin ? 'av-origin-error' : 'av-origin-hint'}
                className={`mt-1.5 ${inputStateClass(Boolean(errors.origin))}`}
              >
                <option value="">Select origin...</option>
                <optgroup label="India">
                  {INDIA_CITIES.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.hubName}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="International">
                  {INTERNATIONAL_CITIES.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.hubName}
                    </option>
                  ))}
                </optgroup>
              </select>
              {errors.origin ? (
                <p id="av-origin-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.origin}
                </p>
              ) : (
                <p id="av-origin-hint" className="mt-1.5 text-xs text-slate-500">
                  Indian or international departure airport.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="av-destination" className="block text-sm font-medium text-slate-800">
                Destination City <span className="text-red-600" aria-hidden="true">*</span>
              </label>
              <select
                id="av-destination"
                name="destination"
                value={values.destination}
                onChange={(e) => updateField('destination', e.target.value)}
                aria-required="true"
                aria-invalid={Boolean(errors.destination)}
                aria-describedby={
                  errors.destination ? 'av-destination-error' : 'av-destination-hint'
                }
                className={`mt-1.5 ${inputStateClass(Boolean(errors.destination))}`}
              >
                <option value="">Select destination...</option>
                <optgroup label="India">
                  {INDIA_CITIES.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.hubName}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="International">
                  {INTERNATIONAL_CITIES.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.hubName}
                    </option>
                  ))}
                </optgroup>
              </select>
              {errors.destination ? (
                <p
                  id="av-destination-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.destination}
                </p>
              ) : (
                <p id="av-destination-hint" className="mt-1.5 text-xs text-slate-500">
                  Must differ from origin city.
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="av-departure-date"
                className="block text-sm font-medium text-slate-800"
              >
                Departure Date <span className="text-red-600" aria-hidden="true">*</span>
              </label>
              <input
                id="av-departure-date"
                name="departureDate"
                type="date"
                min={today}
                value={values.departureDate}
                onChange={(e) => updateField('departureDate', e.target.value)}
                aria-required="true"
                aria-invalid={Boolean(errors.departureDate)}
                aria-describedby={
                  errors.departureDate ? 'av-departure-date-error' : 'av-departure-date-hint'
                }
                className={`mt-1.5 tabular-nums ${inputStateClass(Boolean(errors.departureDate))}`}
              />
              {errors.departureDate ? (
                <p
                  id="av-departure-date-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.departureDate}
                </p>
              ) : (
                <p id="av-departure-date-hint" className="mt-1.5 text-xs text-slate-500">
                  Today or any upcoming travel date.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="av-cabin-class" className="block text-sm font-medium text-slate-800">
                Cabin Class <span className="text-red-600" aria-hidden="true">*</span>
              </label>
              <select
                id="av-cabin-class"
                name="cabinClass"
                value={values.cabinClass}
                onChange={(e) => updateField('cabinClass', e.target.value as CabinClass | '')}
                aria-required="true"
                aria-invalid={Boolean(errors.cabinClass)}
                aria-describedby={errors.cabinClass ? 'av-cabin-class-error' : 'av-cabin-class-hint'}
                className={`mt-1.5 ${inputStateClass(Boolean(errors.cabinClass))}`}
              >
                <option value="">Select cabin class...</option>
                {CABIN_CLASSES.map((cabin) => (
                  <option key={cabin.value} value={cabin.value}>
                    {cabin.label}
                  </option>
                ))}
              </select>
              {errors.cabinClass ? (
                <p
                  id="av-cabin-class-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.cabinClass}
                </p>
              ) : (
                <p id="av-cabin-class-hint" className="mt-1.5 text-xs text-slate-500">
                  Economy, Premium Economy, Business, or First Class.
                </p>
              )}
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'passenger-details',
    title: 'Passenger Details',
    description:
      'Enter the traveler identity, synthetic passport or ID reference, and e-ticket email.',
    validate: (values) => {
      const errors: Record<string, string> = {};
      const trimmedName = values.fullName.trim();
      const trimmedPassport = values.passportId.trim();
      const trimmedEmail = values.contactEmail.trim();

      if (!trimmedName) {
        errors.fullName = 'Full name is required.';
      }

      if (!PASSPORT_PATTERN.test(trimmedPassport)) {
        errors.passportId = 'Passport/ID must be 6–10 alphanumeric characters.';
      }

      if (!trimmedEmail) {
        errors.contactEmail = 'Contact email is required.';
      } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
        errors.contactEmail = 'Enter a valid email address (for example, traveler@aerovista.example).';
      }

      return errors;
    },
    render: ({ values, errors, updateField }) => (
      <div className="max-w-xl space-y-6">
        <div>
          <label htmlFor="av-full-name" className="block text-sm font-medium text-slate-800">
            Full Name <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="av-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="e.g. Elena Vance"
            aria-required="true"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'av-full-name-error' : 'av-full-name-hint'}
            className={`mt-1.5 ${inputStateClass(Boolean(errors.fullName))}`}
          />
          {errors.fullName ? (
            <p
              id="av-full-name-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.fullName}
            </p>
          ) : (
            <p id="av-full-name-hint" className="mt-1.5 text-xs text-slate-500">
              Match the traveler name printed on synthetic travel documentation.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="av-passport-id" className="block text-sm font-medium text-slate-800">
            Synthetic Passport / ID Number <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="av-passport-id"
            name="passportId"
            type="text"
            value={values.passportId}
            onChange={(e) => updateField('passportId', e.target.value)}
            placeholder="e.g. AV849201"
            aria-required="true"
            aria-invalid={Boolean(errors.passportId)}
            aria-describedby={errors.passportId ? 'av-passport-id-error' : 'av-passport-id-hint'}
            className={`mt-1.5 font-mono uppercase ${inputStateClass(Boolean(errors.passportId))}`}
          />
          {errors.passportId ? (
            <p
              id="av-passport-id-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.passportId}
            </p>
          ) : (
            <p id="av-passport-id-hint" className="mt-1.5 text-xs text-slate-500">
              6–10 alphanumeric characters only (example: AV849201).
            </p>
          )}
        </div>

        <div>
          <label htmlFor="av-contact-email" className="block text-sm font-medium text-slate-800">
            Contact Email <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="av-contact-email"
            name="contactEmail"
            type="email"
            autoComplete="email"
            value={values.contactEmail}
            onChange={(e) => updateField('contactEmail', e.target.value)}
            placeholder="e.g. elena.vance@aerovista.example"
            aria-required="true"
            aria-invalid={Boolean(errors.contactEmail)}
            aria-describedby={
              errors.contactEmail ? 'av-contact-email-error' : 'av-contact-email-hint'
            }
            className={`mt-1.5 ${inputStateClass(Boolean(errors.contactEmail))}`}
          />
          {errors.contactEmail ? (
            <p
              id="av-contact-email-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.contactEmail}
            </p>
          ) : (
            <p id="av-contact-email-hint" className="mt-1.5 text-xs text-slate-500">
              Synthetic itinerary confirmation and gate updates are sent here.
            </p>
          )}
        </div>
      </div>
    ),
  },
  {
    id: 'seat-baggage',
    title: 'Seat & Baggage',
    description:
      'Select your preferred cabin seat position and whether to include an extra checked bag.',
    render: ({ values, updateField }) => (
      <div className="max-w-xl space-y-6">
        <fieldset>
          <legend className="block text-sm font-medium text-slate-800">Seat Preference</legend>
          <p className="mt-1 text-xs text-slate-500">
            Choose your preferred seating position inside the {values.cabinClass || 'selected'}{' '}
            cabin.
          </p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {SEAT_PREFERENCES.map((seat) => {
              const isSelected = values.seatPreference === seat.value;
              const radioId = `av-seat-${seat.value.toLowerCase()}`;
              return (
                <label
                  key={seat.value}
                  htmlFor={radioId}
                  className={`flex min-h-[82px] cursor-pointer flex-col justify-between rounded-lg border p-3.5 transition-colors duration-150 focus-within:ring-2 focus-within:ring-sky-600 focus-within:ring-offset-1 ${
                    isSelected
                      ? 'border-sky-600 bg-sky-50/70 text-slate-950'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{seat.value}</span>
                    <input
                      id={radioId}
                      name="seatPreference"
                      type="radio"
                      value={seat.value}
                      checked={isSelected}
                      onChange={() => updateField('seatPreference', seat.value)}
                      className="h-4 w-4 border-slate-300 text-sky-700 focus:ring-sky-600"
                    />
                  </div>
                  <span className="mt-2 text-xs leading-snug text-slate-500">{seat.detail}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
          <div className="flex items-start gap-3">
            <input
              id="av-extra-baggage"
              name="extraBaggage"
              type="checkbox"
              checked={values.extraBaggage}
              onChange={(e) => updateField('extraBaggage', e.target.checked)}
              aria-describedby="av-extra-baggage-hint"
              className="mt-1 h-4 w-4 rounded border-slate-300 text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
            />
            <div>
              <label
                htmlFor="av-extra-baggage"
                className="block cursor-pointer text-sm font-medium text-slate-900"
              >
                Extra Checked Baggage (+23 kg allowance)
              </label>
              <p id="av-extra-baggage-hint" className="mt-1 text-xs leading-relaxed text-slate-500">
                Adds one priority-tagged checked suitcase in addition to standard cabin carry-on.
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'review-ticket',
    title: 'Review Ticket',
    description:
      'Inspect your AeroVista boarding-pass summary below. Use Previous or the step bar to make edits before issuing.',
    render: ({ values }) => {
      const originCity = AEROVISTA_CITIES.find((c) => c.code === values.origin);
      const destCity = AEROVISTA_CITIES.find((c) => c.code === values.destination);

      return (
        <div className="max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white">
          {/* Boarding Pass Top Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-900 px-5 py-4 text-white">
            <div>
              <p className="text-xs font-medium text-sky-300">AeroVista Airlines</p>
              <p className="mt-0.5 font-display text-lg font-semibold tracking-tight">
                {values.origin || '---'} → {values.destination || '---'}
              </p>
            </div>
            <div className="text-right text-xs text-slate-300 tabular-nums">
              <p className="font-mono text-sm font-semibold text-white">Flight AV-408</p>
              <p className="mt-0.5">{values.cabinClass || 'Economy'} Cabin</p>
            </div>
          </div>

          {/* Route Strip */}
          <div className="grid grid-cols-1 gap-4 border-b border-dashed border-slate-300 bg-slate-50/70 px-5 py-4 sm:grid-cols-3">
            <div>
              <p className="text-xs text-slate-500">From</p>
              <p className="mt-0.5 text-sm font-semibold text-slate-900">
                {originCity ? `${originCity.city} (${originCity.code})` : '—'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">To</p>
              <p className="mt-0.5 text-sm font-semibold text-slate-900">
                {destCity ? `${destCity.city} (${destCity.code})` : '—'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Departure Date</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {values.departureDate || '—'}
              </p>
            </div>
          </div>

          {/* Passenger & Preferences */}
          <dl className="divide-y divide-slate-200 px-5 text-sm">
            <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
              <dt className="font-medium text-slate-500">Passenger Name</dt>
              <dd className="font-medium text-slate-900 sm:col-span-2">{values.fullName || '—'}</dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
              <dt className="font-medium text-slate-500">Passport / ID</dt>
              <dd className="font-mono font-medium uppercase text-slate-900 sm:col-span-2">
                {values.passportId || '—'}
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
              <dt className="font-medium text-slate-500">Contact Email</dt>
              <dd className="font-mono text-slate-900 sm:col-span-2">
                {values.contactEmail || '—'}
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
              <dt className="font-medium text-slate-500">Seat Preference</dt>
              <dd className="font-medium text-slate-900 sm:col-span-2">{values.seatPreference}</dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
              <dt className="font-medium text-slate-500">Extra Checked Baggage</dt>
              <dd className="font-medium text-slate-900 sm:col-span-2">
                {values.extraBaggage ? 'Included (+23 kg checked bag)' : 'Standard carry-on only'}
              </dd>
            </div>
          </dl>
        </div>
      );
    },
  },
];

// ---------------------------------------------------------------------------
// Dataset 2: Airport Lounge Pass (2 steps) — AeroVista Airlines
// ---------------------------------------------------------------------------

export interface LoungePassValues {
  terminal: string;
  guestName: string;
  hours: string;
}

export const LOUNGE_PASS_INITIAL_VALUES: LoungePassValues = {
  terminal: '',
  guestName: '',
  hours: '2',
};

export const AEROVISTA_TERMINALS = [
  'Bengaluru (BLR) — Terminal 2 SkyGarden Lounge',
  'Mumbai (BOM) — Terminal 2 Meridian Lounge',
  'New Delhi (DEL) — Terminal 3 Horizon Lounge',
  'Hyderabad (HYD) — Main Concourse AeroLounge',
  'Chennai (MAA) — Terminal 2 Bayview Lounge',
  'Singapore (SIN) — Terminal 3 CloudDeck Lounge',
  'Dubai (DXB) — Concourse B Oasis Lounge',
  'London (LHR) — Terminal 4 North Pier Lounge',
] as const;

export const loungePassSteps: WizardStep<LoungePassValues>[] = [
  {
    id: 'lounge-access',
    title: 'Lounge Access',
    description:
      'Select your AeroVista departure terminal, guest name, and stay duration (1–6 hours).',
    validate: (values) => {
      const errors: Record<string, string> = {};
      const parsedHours = Number(values.hours);

      if (!values.terminal) {
        errors.terminal = 'Please select a terminal.';
      }

      if (values.guestName.trim().length === 0) {
        errors.guestName = 'Guest name is required.';
      }

      if (
        values.hours.trim() === '' ||
        !Number.isInteger(parsedHours) ||
        parsedHours < 1 ||
        parsedHours > 6
      ) {
        errors.hours = 'Hours must be a whole number between 1 and 6.';
      }

      return errors;
    },
    render: ({ values, errors, updateField }) => (
      <div className="max-w-xl space-y-6">
        <div>
          <label htmlFor="av-lounge-terminal" className="block text-sm font-medium text-slate-800">
            Terminal <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <select
            id="av-lounge-terminal"
            name="terminal"
            value={values.terminal}
            onChange={(e) => updateField('terminal', e.target.value)}
            aria-required="true"
            aria-invalid={Boolean(errors.terminal)}
            aria-describedby={errors.terminal ? 'av-lounge-terminal-error' : 'av-lounge-terminal-hint'}
            className={`mt-1.5 ${inputStateClass(Boolean(errors.terminal))}`}
          >
            <option value="">Select a terminal...</option>
            {AEROVISTA_TERMINALS.map((terminal) => (
              <option key={terminal} value={terminal}>
                {terminal}
              </option>
            ))}
          </select>
          {errors.terminal ? (
            <p
              id="av-lounge-terminal-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.terminal}
            </p>
          ) : (
            <p id="av-lounge-terminal-hint" className="mt-1.5 text-xs text-slate-500">
              Select the AeroVista departure concourse lounge.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="av-guest-name" className="block text-sm font-medium text-slate-800">
            Guest Name <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="av-guest-name"
            name="guestName"
            type="text"
            autoComplete="name"
            value={values.guestName}
            onChange={(e) => updateField('guestName', e.target.value)}
            placeholder="e.g. Marcus Lindholm"
            aria-required="true"
            aria-invalid={Boolean(errors.guestName)}
            aria-describedby={errors.guestName ? 'av-guest-name-error' : 'av-guest-name-hint'}
            className={`mt-1.5 ${inputStateClass(Boolean(errors.guestName))}`}
          />
          {errors.guestName ? (
            <p
              id="av-guest-name-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.guestName}
            </p>
          ) : (
            <p id="av-guest-name-hint" className="mt-1.5 text-xs text-slate-500">
              Name presented to the AeroVista SkyLounge reception desk.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="av-lounge-hours" className="block text-sm font-medium text-slate-800">
            Hours (1–6) <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="av-lounge-hours"
            name="hours"
            type="number"
            min={1}
            max={6}
            step={1}
            value={values.hours}
            onChange={(e) => updateField('hours', e.target.value)}
            aria-required="true"
            aria-invalid={Boolean(errors.hours)}
            aria-describedby={errors.hours ? 'av-lounge-hours-error' : 'av-lounge-hours-hint'}
            className={`mt-1.5 tabular-nums ${inputStateClass(Boolean(errors.hours))}`}
          />
          {errors.hours ? (
            <p
              id="av-lounge-hours-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.hours}
            </p>
          ) : (
            <p id="av-lounge-hours-hint" className="mt-1.5 text-xs text-slate-500">
              Enter a stay duration between 1 and 6 hours.
            </p>
          )}
        </div>
      </div>
    ),
  },
  {
    id: 'review-pass',
    title: 'Review Pass',
    description:
      'Verify your AeroVista Airport Lounge Pass details before issuing your reservation pass.',
    render: ({ values }) => (
      <div className="max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-900 px-5 py-4 text-white">
          <div>
            <p className="text-xs font-medium text-sky-300">AeroVista SkyLounge</p>
            <p className="mt-0.5 font-display text-lg font-semibold tracking-tight">
              Single-Visit Lounge Pass
            </p>
          </div>
          <div className="text-right text-xs text-slate-300 tabular-nums">
            <p className="font-mono text-sm font-semibold text-white">{values.hours} hr access</p>
            <p className="mt-0.5">Priority Wi-Fi & Dining</p>
          </div>
        </div>

        <dl className="divide-y divide-slate-200 px-5 text-sm">
          <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="font-medium text-slate-500">Selected Terminal</dt>
            <dd className="font-medium text-slate-900 sm:col-span-2">{values.terminal || '—'}</dd>
          </div>
          <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="font-medium text-slate-500">Guest Name</dt>
            <dd className="font-medium text-slate-900 sm:col-span-2">{values.guestName || '—'}</dd>
          </div>
          <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="font-medium text-slate-500">Access Duration</dt>
            <dd className="font-mono font-medium text-slate-900 tabular-nums sm:col-span-2">
              {values.hours} {Number(values.hours) === 1 ? 'hour' : 'hours'}
            </dd>
          </div>
        </dl>
      </div>
    ),
  },
];

export type ScenarioId = 'flight-booking' | 'lounge-pass';

export interface ScenarioMetadata {
  id: ScenarioId;
  name: string;
  navLabel: string;
  subtitle: string;
  stepCount: number;
  submitLabel: string;
}

export const SCENARIOS: Record<ScenarioId, ScenarioMetadata> = {
  'flight-booking': {
    id: 'flight-booking',
    name: 'Flight Ticket Booking',
    navLabel: 'Flight Booking',
    subtitle: 'Book a multi-step AeroVista itinerary from route selection through boarding review.',
    stepCount: flightBookingSteps.length,
    submitLabel: 'Issue E-Ticket',
  },
  'lounge-pass': {
    id: 'lounge-pass',
    name: 'Airport Lounge Pass',
    navLabel: 'Lounge Pass',
    subtitle: 'Reserve terminal lounge access and confirm guest stay hours.',
    stepCount: loungePassSteps.length,
    submitLabel: 'Issue Lounge Pass',
  },
};
