import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from '../../App';
import { StepperWizard } from './StepperWizard';
import {
  FLIGHT_BOOKING_INITIAL_VALUES,
  LOUNGE_PASS_INITIAL_VALUES,
  flightBookingSteps,
  getTodayLocalIsoDate,
  loungePassSteps,
  type FlightBookingValues,
  type LoungePassValues,
} from '../../data/mockScenarios';

describe('StepperWizard', () => {
  it('blocks progression on invalid inputs, displays inline errors, and clears each error on change', async () => {
    const user = userEvent.setup();
    const handleComplete = vi.fn();

    render(
      <StepperWizard<FlightBookingValues>
        title="Flight Ticket Booking"
        steps={flightBookingSteps}
        initialValues={FLIGHT_BOOKING_INITIAL_VALUES}
        onComplete={handleComplete}
      />,
    );

    const step1Button = screen.getByRole('button', { name: /Route & Date/i });
    expect(step1Button).toHaveAttribute('aria-current', 'step');

    const dateInput = screen.getByLabelText(/Departure Date/i);
    expect(dateInput).toHaveAttribute('min', getTodayLocalIsoDate());

    // Select identical Origin & Destination and leave Departure Date blank
    await user.selectOptions(screen.getByLabelText(/Origin City/i), 'BLR');
    await user.selectOptions(screen.getByLabelText(/Destination City/i), 'BLR');
    await user.click(screen.getByRole('button', { name: /Next/i }));

    expect(step1Button).toHaveAttribute('aria-current', 'step');
    expect(
      screen.getByText(/Destination must be different from the origin city\./i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Please choose a departure date\./i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Destination City/i)).toHaveAttribute('aria-invalid', 'true');
    expect(dateInput).toHaveAttribute('aria-invalid', 'true');
    expect(handleComplete).not.toHaveBeenCalled();

    // Changing Destination clears its error immediately before Next is clicked again
    await user.selectOptions(screen.getByLabelText(/Destination City/i), 'DEL');
    expect(
      screen.queryByText(/Destination must be different from the origin city\./i),
    ).not.toBeInTheDocument();

    // Entering a past Departure Date is blocked by validation
    await user.type(dateInput, '2020-01-15');
    await user.click(screen.getByRole('button', { name: /Next/i }));
    expect(step1Button).toHaveAttribute('aria-current', 'step');
    expect(screen.getByText(/Departure date cannot be in the past\./i)).toBeInTheDocument();

    // Fill valid future Departure Date and advance to Step 2
    await user.clear(dateInput);
    await user.type(dateInput, '2099-12-20');
    await user.click(screen.getByRole('button', { name: /Next/i }));

    const step2Button = screen.getByRole('button', { name: /Passenger Details/i });
    expect(step2Button).toHaveAttribute('aria-current', 'step');

    // Enter invalid Passport/ID and malformed email
    await user.type(screen.getByLabelText(/Full Name/i), 'Aarav Nair');
    await user.type(screen.getByLabelText(/Synthetic Passport \/ ID Number/i), 'A1');
    await user.type(screen.getByLabelText(/Contact Email/i), 'invalid-email');
    await user.click(screen.getByRole('button', { name: /Next/i }));

    expect(step2Button).toHaveAttribute('aria-current', 'step');
    expect(screen.getByText(/Passport\/ID must be 6–10 alphanumeric characters\./i)).toBeInTheDocument();
    expect(screen.getByText(/Enter a valid email address/i)).toBeInTheDocument();
  });

  it('preserves entered values across Previous, Next, completed step headers, and final submission', async () => {
    const user = userEvent.setup();
    const handleComplete = vi.fn();

    render(
      <StepperWizard<FlightBookingValues>
        title="Flight Ticket Booking"
        steps={flightBookingSteps}
        initialValues={FLIGHT_BOOKING_INITIAL_VALUES}
        submitLabel="Issue E-Ticket"
        onComplete={handleComplete}
      />,
    );

    // Step 1: Route & Date (India to International, Premium Economy / First Class)
    const cabinSelect = screen.getByLabelText(/Cabin Class/i);
    expect(screen.getByRole('option', { name: 'Economy' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Premium Economy' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Business' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'First Class' })).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText(/Origin City/i), 'BOM');
    await user.selectOptions(screen.getByLabelText(/Destination City/i), 'SIN');
    await user.type(screen.getByLabelText(/Departure Date/i), '2026-12-24');
    await user.selectOptions(cabinSelect, 'Premium Economy');
    await user.click(screen.getByRole('button', { name: /Next/i }));

    // Step 2: Passenger Details
    await user.type(screen.getByLabelText(/Full Name/i), 'Aarav Nair');
    await user.type(screen.getByLabelText(/Synthetic Passport \/ ID Number/i), 'AV849201');
    await user.type(screen.getByLabelText(/Contact Email/i), 'aarav.nair@aerovista.example');
    await user.click(screen.getByRole('button', { name: /Next/i }));

    // Step 3: Seat & Baggage
    await user.click(screen.getByRole('radio', { name: /^Aisle/i }));
    await user.click(screen.getByLabelText(/Extra Checked Baggage/i));

    // Go back with Previous and confirm Step 2 values are preserved
    await user.click(screen.getByRole('button', { name: /Previous/i }));
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue('Aarav Nair');
    expect(screen.getByLabelText(/Synthetic Passport \/ ID Number/i)).toHaveValue('AV849201');
    expect(screen.getByLabelText(/Contact Email/i)).toHaveValue('aarav.nair@aerovista.example');

    // Go back again to Step 1 and confirm Step 1 values are preserved
    await user.click(screen.getByRole('button', { name: /Previous/i }));
    expect(screen.getByLabelText(/Origin City/i)).toHaveValue('BOM');
    expect(screen.getByLabelText(/Destination City/i)).toHaveValue('SIN');
    expect(screen.getByLabelText(/Departure Date/i)).toHaveValue('2026-12-24');
    expect(screen.getByLabelText(/Cabin Class/i)).toHaveValue('Premium Economy');

    // Jump forward via completed Step 3 header and verify Step 3 state stayed intact
    await user.click(screen.getByRole('button', { name: /Seat & Baggage/i }));
    expect(screen.getByRole('radio', { name: /^Aisle/i })).toBeChecked();
    expect(screen.getByLabelText(/Extra Checked Baggage/i)).toBeChecked();

    // Advance to Step 4: Review Ticket
    await user.click(screen.getByRole('button', { name: /Next/i }));
    expect(screen.getByRole('button', { name: /Review Ticket/i })).toHaveAttribute(
      'aria-current',
      'step',
    );
    expect(screen.getByText('Aarav Nair')).toBeInTheDocument();
    expect(screen.getByText('AV849201')).toBeInTheDocument();

    // Submit final step
    await user.click(screen.getByRole('button', { name: /Issue E-Ticket/i }));
    expect(handleComplete).toHaveBeenCalledTimes(1);
    expect(handleComplete).toHaveBeenCalledWith({
      origin: 'BOM',
      destination: 'SIN',
      departureDate: '2026-12-24',
      cabinClass: 'Premium Economy',
      fullName: 'Aarav Nair',
      passportId: 'AV849201',
      contactEmail: 'aarav.nair@aerovista.example',
      seatPreference: 'Aisle',
      extraBaggage: true,
    });
  });

  it('renders dedicated loading, empty, and error states with a working Retry button', async () => {
    const user = userEvent.setup();
    const handleRetry = vi.fn();
    const handleComplete = vi.fn();

    const { rerender } = render(
      <StepperWizard<FlightBookingValues>
        steps={flightBookingSteps}
        initialValues={FLIGHT_BOOKING_INITIAL_VALUES}
        status="loading"
        loadingMessage="Loading AeroVista flight schedule..."
        onComplete={handleComplete}
      />,
    );

    expect(screen.getByRole('status')).toHaveTextContent(/Loading AeroVista flight schedule/i);

    rerender(
      <StepperWizard<FlightBookingValues>
        steps={flightBookingSteps}
        initialValues={FLIGHT_BOOKING_INITIAL_VALUES}
        status="empty"
        emptyMessage="No flight steps configured right now."
        onComplete={handleComplete}
      />,
    );
    expect(screen.getByText('No flight steps configured right now.')).toBeInTheDocument();

    rerender(
      <StepperWizard<FlightBookingValues>
        steps={[]}
        initialValues={FLIGHT_BOOKING_INITIAL_VALUES}
        status="idle"
        emptyMessage="Steps list is empty."
        onComplete={handleComplete}
      />,
    );
    expect(screen.getByText('Steps list is empty.')).toBeInTheDocument();

    rerender(
      <StepperWizard<FlightBookingValues>
        steps={flightBookingSteps}
        initialValues={FLIGHT_BOOKING_INITIAL_VALUES}
        status="error"
        errorMessage="Unable to load flight availability."
        onRetry={handleRetry}
        onComplete={handleComplete}
      />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Unable to load flight availability.');
    await user.click(screen.getByRole('button', { name: /^Retry$/i }));
    expect(handleRetry).toHaveBeenCalledTimes(1);
  });

  it('supports switching between Flight Ticket Booking and Airport Lounge Pass datasets and completing Lounge Pass', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Starts on Dataset 1: Flight Ticket Booking
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Flight Ticket Booking');
    expect(screen.getByRole('button', { name: /Route & Date/i })).toHaveAttribute(
      'aria-current',
      'step',
    );

    // Switch to Dataset 2: Airport Lounge Pass via toolbar
    await user.click(screen.getByRole('button', { name: /Dataset 2: Airport Lounge Pass/i }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Airport Lounge Pass');
    expect(screen.getByRole('button', { name: /Lounge Access/i })).toHaveAttribute(
      'aria-current',
      'step',
    );

    // Terminal dropdown starts on "Select a terminal..."
    const terminalSelect = screen.getByLabelText(/Terminal/i);
    expect(terminalSelect).toHaveValue('');

    // Validate Lounge Access terminal, guest name, and hours (1-6)
    const hoursInput = screen.getByLabelText(/Hours \(1–6\)/i);
    await user.clear(hoursInput);
    await user.type(hoursInput, '9');
    await user.click(screen.getByRole('button', { name: /Next/i }));

    expect(screen.getByText(/Please select a terminal\./i)).toBeInTheDocument();
    expect(screen.getByText(/Guest name is required\./i)).toBeInTheDocument();
    expect(screen.getByText(/Hours must be a whole number between 1 and 6\./i)).toBeInTheDocument();

    // Fix inputs and complete Lounge Pass
    await user.selectOptions(terminalSelect, 'Mumbai (BOM) — Terminal 2 Meridian Lounge');
    await user.type(screen.getByLabelText(/Guest Name/i), 'Diya Kulkarni');
    await user.clear(hoursInput);
    await user.type(hoursInput, '3');
    await user.click(screen.getByRole('button', { name: /Next/i }));

    expect(screen.getByRole('button', { name: /Review Pass/i })).toHaveAttribute(
      'aria-current',
      'step',
    );
    await user.click(screen.getByRole('button', { name: /Issue Lounge Pass/i }));

    expect(screen.getByText(/Lounge Reservation Confirmed/i)).toBeInTheDocument();
    expect(screen.getByText('Diya Kulkarni')).toBeInTheDocument();
  });

  it('executes Airport Lounge Pass directly in standalone StepperWizard<LoungePassValues>', async () => {
    const user = userEvent.setup();
    const handleComplete = vi.fn();

    render(
      <StepperWizard<LoungePassValues>
        title="Airport Lounge Pass"
        steps={loungePassSteps}
        initialValues={LOUNGE_PASS_INITIAL_VALUES}
        submitLabel="Issue Lounge Pass"
        onComplete={handleComplete}
      />,
    );

    await user.selectOptions(
      screen.getByLabelText(/Terminal/i),
      'Bengaluru (BLR) — Terminal 2 SkyGarden Lounge',
    );
    await user.type(screen.getByLabelText(/Guest Name/i), 'Rohan Deshmukh');
    await user.click(screen.getByRole('button', { name: /Next/i }));
    await user.click(screen.getByRole('button', { name: /Issue Lounge Pass/i }));

    expect(handleComplete).toHaveBeenCalledWith({
      terminal: 'Bengaluru (BLR) — Terminal 2 SkyGarden Lounge',
      guestName: 'Rohan Deshmukh',
      hours: '2',
    });
  });
});
