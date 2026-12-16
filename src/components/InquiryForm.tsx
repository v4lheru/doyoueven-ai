import { track } from '@/analytics';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Copy, LoaderCircle } from 'lucide-react';
import { calendar, email } from '@/data/links';

const topics = ['Automation', 'AI application', 'Training', 'Second Brain', 'Audit', 'Other'];

export default function InquiryForm({ speaking = false }: { speaking?: boolean }) {
  const [topic, setTopic] = useState(speaking ? 'Speaking invitation' : topics[0]);
  const [status, setStatus] = useState<'ready' | 'sending' | 'slow' | 'sent' | 'error' | 'inactive'>('ready');
  const [copyLabel, setCopyLabel] = useState('Copy message');
  const request = useRef<AbortController | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const sending = status === 'sending' || status === 'slow';
  useEffect(() => () => request.current?.abort(), []);

  async function copyMessage() {
    try {
      if (!form.current) return;
      const value = (name: string) =>
        form.current
          ?.querySelector<HTMLInputElement | HTMLTextAreaElement>('[name="' + name + '"]')
          ?.value.trim();
      const message = [
        topic,
        value('name'),
        value('email'),
        value('message'),
        value(speaking ? 'event_details' : 'tools'),
      ]
        .filter(Boolean)
        .join('\n');
      await navigator.clipboard.writeText(message);
      setCopyLabel('Copied');
    } catch {
      setCopyLabel('Select and copy the text above');
    }
  }

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (request.current || status === 'sent' || status === 'inactive') return;
    const data = new FormData(e.currentTarget);
    if (data.get('website')) return;
    const body = new URLSearchParams();
    data.forEach((value, key) => {
      if (key !== 'website') body.set(key, String(value).trim());
    });
    if (!body.get('name') || !body.get('message')) {
      const field = e.currentTarget.elements.namedItem(
        !body.get('name') ? 'name' : 'message',
      ) as HTMLInputElement;
      field.setCustomValidity('Please enter more than spaces.');
      field.reportValidity();
      return;
    }
    body.set('topic', topic);
    body.set('_subject', 'doyoueven.ai / ' + topic);
    const controller = new AbortController();
    setCopyLabel('Copy message');
    request.current = controller;
    const slow = window.setTimeout(() => setStatus('slow'), 4000);
    const timeout = window.setTimeout(() => controller.abort(), 50000);
    setStatus('sending');
    try {
      const response = await fetch('https://formsubmit.co/ajax/' + email, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body,
        signal: controller.signal,
      });
      const result = await response.json();
      if (/needs activation|activate (the |your )?form/i.test(result.message || '')) {
        setStatus('inactive');
      } else if (response.ok && (result.success === true || result.success === 'true')) {
        setStatus('sent');
        track(speaking ? 'speaking-enquiry' : 'project-enquiry');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      request.current = null;
      window.clearTimeout(slow);
      window.clearTimeout(timeout);
    }
  }
  return (
    <div className="interactive-panel brief">
      <div className="panel-bar">
        {speaking ? 'Speaking invitation' : 'Project brief'}
        {status === 'sent' && <Check size={18} />}
      </div>
      {status === 'sent' ? (
        <div className="brief-inner" role="status">
          <strong>Thanks, your {speaking ? 'invitation' : 'brief'} was submitted.</strong>
          <p>Uroš can reply to the email address you provided.</p>
          <button className="text-link" onClick={() => setStatus('ready')}>
            Send another message
          </button>
        </div>
      ) : (
        <form
          ref={form}
          className="brief-inner"
          onInput={() => setCopyLabel('Copy message')}
          method="post"
          action={'https://formsubmit.co/' + email}
          onSubmit={send}
        >
          <input type="hidden" name="topic" value={topic} />
          <fieldset disabled={sending}>
            {!speaking && (
              <div className="filters" role="group" aria-label="Project type">
                {topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={topic === t}
                    onClick={() => {
                      setTopic(t);
                      setCopyLabel('Copy message');
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
            <div className="brief-contact">
              <label>
                Your name
                <input
                  name="name"
                  required
                  autoComplete="name"
                  maxLength={100}
                  onInput={(e) => e.currentTarget.setCustomValidity('')}
                />
              </label>
              <label>
                Reply email
                <input type="email" name="email" required autoComplete="email" maxLength={254} />
              </label>
            </div>
            <label>
              {speaking ? 'Tell me about your event' : 'What would you like to change?'}
              <textarea
                name="message"
                required
                maxLength={2500}
                onInput={(e) => e.currentTarget.setCustomValidity('')}
                placeholder={
                  speaking
                    ? 'Event name, audience, topic and format…'
                    : 'We spend every Friday combining reports by hand…'
                }
              />
            </label>
            <label>
              {speaking ? 'Date and location (optional)' : 'Which tools do you use? (optional)'}
              <input
                name={speaking ? 'event_details' : 'tools'}
                maxLength={200}
                placeholder={speaking ? 'Late May, Belgrade or online…' : 'Slack, Google Sheets, Salesforce…'}
              />
            </label>
            <div hidden>
              <label>
                Leave blank
                <input name="website" autoComplete="off" tabIndex={-1} />
              </label>
            </div>
            {status !== 'inactive' && (
              <button className="action" type="submit">
                {sending ? (
                  <>
                    {status === 'slow' ? 'Waiting for confirmation…' : 'Sending…'}{' '}
                    <LoaderCircle className="animate-spin" size={16} />
                  </>
                ) : (
                  <>
                    {speaking ? 'Send invitation' : 'Send brief'} <ArrowRight size={16} />
                  </>
                )}
              </button>
            )}
          </fieldset>
          <div
            role="status"
            className={status === 'slow' || status === 'inactive' || status === 'error' ? 'brief-help' : ''}
          >
            {status === 'slow' && (
              <p>
                We’re still waiting for confirmation. Please send only once. You can stop waiting and keep
                your message here.
              </p>
            )}
            {status === 'inactive' && (
              <p>
                We can’t confirm delivery because the studio’s form is awaiting activation. Your message is
                still here. Please book a call to reach Uroš.
              </p>
            )}
            {status === 'error' && (
              <p>
                We couldn’t confirm delivery. Your message is still here. If you already sent it, retrying
                could send it twice.
              </p>
            )}
            {(status === 'ready' || status === 'sending') && (
              <p>FormSubmit forwards your message to Uroš. Please leave out sensitive details.</p>
            )}
          </div>
          {(status === 'slow' || status === 'inactive' || status === 'error') && (
            <div className="brief-options">
              {status === 'slow' && (
                <button className="text-link" type="button" onClick={() => request.current?.abort()}>
                  Stop waiting
                </button>
              )}
              <button className="text-link" type="button" onClick={copyMessage}>
                <Copy size={14} />
                {copyLabel}
              </button>
              <a className="text-link" href={calendar} target="_blank" rel="noopener noreferrer">
                Book a call <ArrowRight size={14} />
              </a>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
