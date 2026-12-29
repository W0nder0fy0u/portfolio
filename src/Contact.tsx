import { useState } from 'react';
import { links } from './data';
import { ArrowUpRight, Copy } from 'lucide-react';

export function Contact() {
  const email=links.email.slice(7);
  const [status,setStatus]=useState('');
  const [busy,setBusy]=useState(false);
  const [copied,setCopied]=useState(false);
  const [length,setLength]=useState(0);
  async function submit(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form=e.currentTarget;
    const fields=new FormData(form);
    const read=(key:string)=>String(fields.get(key) || '').trim();
    if (busy || read('website')) return;
    if (!read('name') || !read('message')) return setStatus('Please enter your name and message.');
    if (location.protocol==='file:' || document.documentElement.hasAttribute('data-preview'))
      return setStatus('This is a preview. No email was sent. You can copy my email address above.');
    setBusy(true);
    setStatus('Sending…');
    try {
      const res=await fetch('https://formsubmit.co/ajax/'+email,{
        method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({name:read('name'),email:read('email'),message:read('message'),topic:read('topic'),_subject:'Portfolio enquiry · '+read('topic')}),
        signal:AbortSignal.timeout(15000)
      });
      const data=await res.json();
      if (!res.ok || ![true,'true'].includes(data.success) || /activat|confirm/i.test(data.message||'')) throw new Error();
      setStatus('Thanks. Your message was submitted for delivery.');
      form.reset();
      setLength(0);
    } catch {setStatus('Delivery couldn’t be confirmed. Your message is still here. Try again or copy my address.');}
    finally {setBusy(false);}
  }
  async function copy() {
    try {await navigator.clipboard.writeText(email);setCopied(true);}
    catch {setStatus('Select the email address to copy it manually.');}
  }
  return <div className="container reach">
    <aside><h2>Write to me</h2><p>For internship opportunities, project enquiries or a technical question, tell me what you have in mind.</p>
      <button type="button" onClick={copy}>{email} <Copy size={16}/></button>
      <small role="status">{copied?'Copied':'Copy email address'}</small>
      <a href={links.linkedin}>LinkedIn <ArrowUpRight size={16}/></a><a href={links.github}>GitHub <ArrowUpRight size={16}/></a>
    </aside>
    <form onSubmit={submit} method="post">
      <label>Your name<input name="name" autoComplete="name" required maxLength={90}/></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
      <input name="website" hidden tabIndex={-1} autoComplete="off"/>
      <label>Topic<select name="topic">{['Internship or job opportunity','Project enquiry','Technical question','Other'].map(s=><option key={s}>{s}</option>)}</select></label>
      <label>Message <small>{length} / 3000</small><textarea name="message" rows={5} required maxLength={3000} onChange={e=>setLength(e.target.value.length)}/></label>
      <p>{typeof document !== 'undefined' && document.documentElement.hasAttribute('data-preview')?'Preview only. Sending is disabled here.':'FormSubmit processes your contact details and message for email delivery.'}</p>
      <button disabled={busy} className="button primary">{busy?'Sending…':'Send message'} <ArrowUpRight size={18}/></button>
      <p role="status">{status}</p>
    </form>
  </div>;
}
