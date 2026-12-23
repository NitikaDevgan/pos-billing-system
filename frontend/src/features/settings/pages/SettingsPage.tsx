import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '../../../components/Button/Button';
import { Input } from '../../../components/Input/Input';
import { getErrorMessage } from '../../../services/apiClient';
import { settingsApi } from '../settingsApi';

export function SettingsPage() {
  const [gstRate, setGstRate] = useState('');
  const [gstin, setGstin] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>();
  const [savedMessage, setSavedMessage] = useState<string>();

  useEffect(() => {
    settingsApi.get()
      .then((settings) => { setGstRate(String(Number(settings.gstRate))); setGstin(settings.gstin); })
      .catch((loadError) => setError(getErrorMessage(loadError)))
      .finally(() => setIsLoading(false));
  }, []);

  const rate = Number(gstRate);
  const rateError = gstRate.trim() === '' || !Number.isFinite(rate) || rate < 0 || rate > 28 ? 'Enter a GST % between 0 and 28.' : undefined;
  const gstinError = gstin.trim() !== '' && !/^[0-9A-Za-z]{15}$/.test(gstin.trim()) ? 'GSTIN is 15 letters/digits, or leave it blank.' : undefined;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (rateError || gstinError) return;
    setIsSubmitting(true);
    setError(undefined);
    setSavedMessage(undefined);
    try {
      const saved = await settingsApi.update({ gstRate: rate, gstin: gstin.trim() });
      setGstRate(String(Number(saved.gstRate)));
      setGstin(saved.gstin);
      setSavedMessage('Saved. New bills will use this GST rate.');
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="admin-page">
      <div className="admin-page__heading">
        <div>
          <p className="panel-label">Billing</p>
          <h1>GST Settings</h1>
        </div>
      </div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      {isLoading ? <p>Loading settings…</p> : (
        <form className="admin-form settings-form" onSubmit={handleSubmit} noValidate>
          <Input
            label="GST rate (%)"
            type="number"
            inputMode="decimal"
            min={0}
            max={28}
            step="0.01"
            value={gstRate}
            error={rateError}
            onChange={(event) => { setGstRate(event.target.value); setSavedMessage(undefined); }}
          />
          <Input
            label="GSTIN (printed on the bill)"
            value={gstin}
            maxLength={15}
            error={gstinError}
            onChange={(event) => { setGstin(event.target.value.toUpperCase()); setSavedMessage(undefined); }}
          />
          <p className="payment__hint">Menu prices exclude GST. The rate is added on top of the subtotal and shown on the bill as CGST + SGST (half each). Set it to 0 to stop charging GST.</p>
          {savedMessage && <p role="status">{savedMessage}</p>}
          <div className="admin-form__actions">
            <Button type="submit" disabled={isSubmitting || Boolean(rateError || gstinError)}>{isSubmitting ? 'Saving…' : 'Save'}</Button>
          </div>
        </form>
      )}
    </section>
  );
}
