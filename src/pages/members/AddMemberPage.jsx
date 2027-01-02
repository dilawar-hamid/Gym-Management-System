import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
  ArrowLeft,
  UserPlus,
  UserRound,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  Wallet,
  Clock3,
  FileText,
  CheckCircle2
} from 'lucide-react';

import { ROUTES } from '../../app/routeConfig';

import './AddMemberPage.css';


function getLocalDateString() {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}


function getEndDate(startDate, duration) {
  if (!startDate || Number(duration) < 1) return '';

  const [year, month, day] = startDate.split('-').map(Number);

  const date = new Date(year, month - 1, day, 12);

  date.setDate(date.getDate() + Number(duration) - 1);

  const endYear = date.getFullYear();
  const endMonth = String(date.getMonth() + 1).padStart(2, '0');
  const endDay = String(date.getDate()).padStart(2, '0');

  return `${endYear}-${endMonth}-${endDay}`;
}


function AddMemberPage({ gymProfile = {}, onAddMember }) {
  const navigate = useNavigate();

  const [values, setValues] = useState(() => ({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    notes: '',

    startDate: getLocalDateString(),

    durationDays: String(gymProfile?.duration || 30),

    feeAmount: String(gymProfile?.monthlyFee || 0),

    status: 'active'
  }));

  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);


  const updateField = (event) => {
    const { name, value } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: value
    }));

    if (error) setError('');
  };


  const endDate = getEndDate(
    values.startDate,
    values.durationDays
  );


  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');

    if (isSaving) return;

    setIsSaving(true);

    try {
      const result = await onAddMember?.({
        fullName: values.fullName,
        phone: values.phone,
        email: values.email,
        address: values.address,
        notes: values.notes,

        membership: {
          startDate: values.startDate,
          durationDays: Number(values.durationDays),
          feeAmount: Number(values.feeAmount),
          currency: gymProfile?.currency || 'PKR',
          status: values.status
        }
      });

      if (!result?.ok) {
        setError(result?.message || 'Unable to register this member.');
        return;
      }

      navigate(ROUTES.MEMBERS, {
        replace: true,
        state: {
          successMessage: `${result.member.fullName} has been added successfully.`
        }
      });

    } catch (saveError) {
      setError(
        saveError.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setIsSaving(false);
    }
  };


  return (
    <div className="add-member-page">

      {/* Page Heading */}

      <div className="add-member-heading">

        <div>
          <span className="add-member-eyebrow">
            MEMBER MANAGEMENT
          </span>

          <h2>Add New Member</h2>

          <p>
            Register a member and configure their initial membership.
          </p>
        </div>

        <Link
          to={ROUTES.MEMBERS}
          className="add-member-back-link"
        >
          <ArrowLeft size={17} />
          Back to Members
        </Link>

      </div>


      <form onSubmit={handleSubmit}>

        {/* Personal Information */}

        <section className="add-member-card">

          <div className="add-member-section-heading">

            <div className="add-member-section-icon">
              <UserRound size={20} />
            </div>

            <div>
              <h3>Personal Information</h3>

              <p>
                Enter the member's basic contact information.
              </p>
            </div>

          </div>


          <div className="add-member-grid">

            <div className="add-member-field">
              <label htmlFor="member-full-name">
                Full Name <span>*</span>
              </label>

              <div className="add-member-input-wrap">
                <UserRound size={17} />

                <input
                  id="member-full-name"
                  name="fullName"
                  type="text"
                  placeholder="Enter member's full name"
                  value={values.fullName}
                  onChange={updateField}
                  autoComplete="name"
                  maxLength={100}
                  required
                />
              </div>
            </div>


            <div className="add-member-field">
              <label htmlFor="member-phone">
                Phone Number <span>*</span>
              </label>

              <div className="add-member-input-wrap">
                <Phone size={17} />

                <input
                  id="member-phone"
                  name="phone"
                  type="tel"
                  placeholder="e.g. 03001234567"
                  value={values.phone}
                  onChange={updateField}
                  autoComplete="tel"
                  maxLength={20}
                  required
                />
              </div>
            </div>


            <div className="add-member-field">
              <label htmlFor="member-email">
                Email Address
              </label>

              <div className="add-member-input-wrap">
                <Mail size={17} />

                <input
                  id="member-email"
                  name="email"
                  type="email"
                  placeholder="member@example.com"
                  value={values.email}
                  onChange={updateField}
                  autoComplete="email"
                  maxLength={150}
                />
              </div>

              <small>Optional</small>
            </div>


            <div className="add-member-field">
              <label htmlFor="member-address">
                Address
              </label>

              <div className="add-member-input-wrap">
                <MapPin size={17} />

                <input
                  id="member-address"
                  name="address"
                  type="text"
                  placeholder="Enter member's address"
                  value={values.address}
                  onChange={updateField}
                  maxLength={250}
                />
              </div>

              <small>Optional</small>
            </div>


            <div className="add-member-field add-member-full-width">
              <label htmlFor="member-notes">
                Additional Notes
              </label>

              <div className="add-member-textarea-wrap">
                <FileText size={17} />

                <textarea
                  id="member-notes"
                  name="notes"
                  placeholder="Add any relevant member information..."
                  value={values.notes}
                  onChange={updateField}
                  rows={3}
                  maxLength={1000}
                />
              </div>

              <small>Optional</small>
            </div>

          </div>

        </section>


        {/* Membership Information */}

        <section className="add-member-card">

          <div className="add-member-section-heading">

            <div className="add-member-section-icon">
              <Wallet size={20} />
            </div>

            <div>
              <h3>Membership Information</h3>

              <p>
                Configure the member's fee, duration and membership dates.
              </p>
            </div>

          </div>


          <div className="add-member-grid">

            <div className="add-member-field">
              <label htmlFor="member-start-date">
                Membership Start Date <span>*</span>
              </label>

              <div className="add-member-input-wrap">
                <CalendarDays size={17} />

                <input
                  id="member-start-date"
                  name="startDate"
                  type="date"
                  value={values.startDate}
                  onChange={updateField}
                  required
                />
              </div>
            </div>


            <div className="add-member-field">
              <label htmlFor="member-duration">
                Duration (Days) <span>*</span>
              </label>

              <div className="add-member-input-wrap">
                <Clock3 size={17} />

                <input
                  id="member-duration"
                  name="durationDays"
                  type="number"
                  min="1"
                  step="1"
                  value={values.durationDays}
                  onChange={updateField}
                  required
                />
              </div>
            </div>


            <div className="add-member-field">
              <label htmlFor="member-fee">
                Membership Fee <span>*</span>
              </label>

              <div className="add-member-input-wrap">
                <Wallet size={17} />

                <input
                  id="member-fee"
                  name="feeAmount"
                  type="number"
                  min="0"
                  step="1"
                  value={values.feeAmount}
                  onChange={updateField}
                  required
                />
              </div>
            </div>


            <div className="add-member-field">
              <label htmlFor="member-currency">
                Currency
              </label>

              <div className="add-member-input-wrap add-member-currency">
                <Wallet size={17} />

                <input
                  id="member-currency"
                  type="text"
                  value={gymProfile?.currency || 'PKR'}
                  readOnly
                />
              </div>
            </div>


            <div className="add-member-field">
              <label htmlFor="member-status">
                Initial Status
              </label>

              <select
                id="member-status"
                name="status"
                value={values.status}
                onChange={updateField}
              >
                <option value="active">Active</option>
                <option value="paused">Paused</option>
              </select>
            </div>

          </div>


          {/* Membership Preview */}

          <div className="add-member-preview">

            <div>
              <span>Membership Ends</span>

              <strong>
                {endDate || 'Select a valid start date and duration'}
              </strong>
            </div>

            <div>
              <span>Membership Fee</span>

              <strong>
                {gymProfile?.currency || 'PKR'}{' '}
                {Number(values.feeAmount || 0).toLocaleString()}
              </strong>
            </div>

          </div>

        </section>


        {/* Error */}

        {error && (
          <div className="add-member-error" role="alert">
            {error}
          </div>
        )}


        {/* Form Actions */}

        <div className="add-member-actions">

          <Link
            to={ROUTES.MEMBERS}
            className="add-member-cancel"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="add-member-submit"
            disabled={isSaving}
          >
            <CheckCircle2 size={17} />

            {isSaving ? 'Saving Member...' : 'Save Member'}
          </button>

        </div>

      </form>

    </div>
  );
}

export default AddMemberPage;