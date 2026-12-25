import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '../../../components/Button/Button';
import { Input } from '../../../components/Input/Input';
import { getErrorMessage } from '../../../services/apiClient';
import { settingsApi } from '../settingsApi';

export function SettingsPage() {
  const [gstin, setGstin] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>();
  const [savedMessage, setSavedMessage] = useState<string>();

  useEffect(() => {
    settingsApi.get()
      .then((settings) => setGstin(settings.gstin))
      .catch((loadError) => setError(getErrorMessage(loadError)))
      .finally(() => setIsLoading(false));
  }, []);

  const gstinError = gstin.trim() !== '' && !/^[0-9A-Za-z]{15}$/.test(gstin.trim()) ? 'GSTIN is 15 letters/digits, or leave it blank.' : undefined;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (gstinError) return;
    setIsSubmitting(true);
    setError(undefined);
    setSavedMessage(undefined);
    try {
      const saved = await settingsApi.update({ gstin: gstin.trim() });
      setGstin(saved.gstin);
      setSavedMessage('Saved. New bills will show this GSTIN.');
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="admin-page">
      <div className="admin-page__heading">
        <h1>Bill settings</h1>
      </div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      {isLoading ? <p>Loading settings…</p> : (
        <form className="admin-form settings-form" onSubmit={handleSubmit} noValidate>
          <Input
            label="GSTIN (printed on the bill)"
            value={gstin}
            maxLength={15}
            error={gstinError}
            onChange={(event) => { setGstin(event.target.value.toUpperCase()); setSavedMessage(undefined); }}
          />
          <p className="payment__hint">Leave blank to keep it off the bill. No GST is added to menu prices.</p>
          {savedMessage && <p role="status">{savedMessage}</p>}
          <div className="admin-form__actions">
            <Button type="submit" disabled={isSubmitting || Boolean(gstinError)}>{isSubmitting ? 'Saving…' : 'Save'}</Button>
          </div>
        </form>
      )}
    </section>
  );
}
