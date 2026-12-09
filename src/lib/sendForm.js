// Sends form submissions to Web3Forms, which emails them to the site owner.
// The access key is public by design: it can only deliver mail to the
// address it was registered with.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '9244111f-58eb-44eb-b558-7a5890b49f86'

export async function sendForm({ subject, fromName, email, fields, botcheck }) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject,
      from_name: 'Concordia Birth Care website',
      name: fromName,
      email,
      replyto: email,
      botcheck: botcheck || '',
      ...fields,
    }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.success) throw new Error(data.message || 'Submission failed')
  return data
}
