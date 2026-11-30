import { useRef, useEffect } from 'react';
import { CloseIcon, CheckIcon } from './icons';

export function GetStartedDialog({
  open,
  onClose,
  onSubmit,
  email,
  setEmail,
  error,
  setError,
  loading,
  view,
  triggerRef
}) {
  const dialogRef = useRef(null);
  const emailRef = useRef(null);
  const successHeadingRef = useRef(null);

  // Open / close the native modal dialog
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      setTimeout(() => emailRef.current?.focus(), 30);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Focus success heading when the view switches
  useEffect(() => {
    if (view === 'success' && successHeadingRef.current) {
      successHeadingRef.current.focus();
    }
  }, [view]);

  const handleClose = () => {
    onClose();
    const trigger = triggerRef.current;
    if (trigger?.focus) trigger.focus();
  };

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleBlur = () => {
    const v = email.trim();
    if (v && !validateEmail(v)) {
      setError('Enter a valid email address.');
    } else {
      setError('');
    }
  };

  const handleInput = () => {
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = email.trim();
    if (!validateEmail(v)) {
      setError('Enter a valid email address.');
      emailRef.current?.focus();
      return;
    }
    onSubmit(v);
  };

  return (
    <dialog
      ref={dialogRef}
      id="get-dialog"
      aria-labelledby="dialog-title"
      onClick={(e) => e.target === e.currentTarget && handleClose()}
      onCancel={(e) => { e.preventDefault(); handleClose(); }}
    >
      <div className="dialog-inner">
        <div className="dialog-head">
          <h2 id="dialog-title">Get started</h2>
          <button type="button" className="dialog-close" onClick={handleClose} aria-label="Close dialog">
            <CloseIcon />
          </button>
        </div>

        <div id="dialog-form-view" hidden={view !== 'form'}>
          <p className="dialog-copy">Drop your email and we'll be in touch when Joyn launches in your area.</p>
          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <input
                ref={emailRef}
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={handleBlur}
                onInput={handleInput}
              />
              <p className="field-error" id="email-error" role="alert" aria-live="polite">{error}</p>
            </div>
            <div className="dialog-actions">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? <span className="spinner" aria-hidden="true" /> : 'Join the list'}
              </button>
            </div>
          </form>
        </div>

        <div className="success-view" id="dialog-success-view" hidden={view !== 'success'}>
          <div className="success-icon" aria-hidden="true">
            <CheckIcon />
          </div>
          <h2 ref={successHeadingRef} tabIndex={-1}>You're on the list.</h2>
          <p>We'll be in touch when Joyn launches near you. Safe travels.</p>
        </div>
      </div>
    </dialog>
  );
}