// Shared join-form logic for / and /bn/.
// After running supabase/join.sql, fill in these two values (the anon key is public by design).
var SUPABASE_URL = 'https://zqyatprprpidzpzaafur.supabase.co', SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpxeWF0cHJwcnBpZHpwemFhZnVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4OTY2MTMsImV4cCI6MjExMjQ3MjYxM30.F-u0ijBDwerW7ABecCAhj6D_TFemYGGK0--pi1z65bk';
(function () {
  var bn = document.documentElement.lang === 'bn';
  var T = bn ? {
    bad: 'অনুগ্রহ করে নাম ও সঠিক ইমেইল দিন।', agree: 'অনুগ্রহ করে সম্মতির বক্সে টিক দিন।',
    mail: 'আপনার তথ্য পাঠাতে ইমেইল অ্যাপ খুলছে।', sending: 'পাঠানো হচ্ছে…',
    okw: 'আপনি তালিকায় আছেন। চালুর সময় আমরা ইমেইল করব।', okv: 'ধন্যবাদ! কীভাবে সাহায্য করতে পারেন, সে বিষয়ে আমরা যোগাযোগ করব।',
    dup: 'এই ইমেইল দিয়ে আপনি আগেই যোগ দিয়েছেন। ধন্যবাদ!', err: 'কিছু একটা ভুল হয়েছে। আবার চেষ্টা করুন বা talha@neardonor.com-এ ইমেইল করুন।', off: 'ইন্টারনেট সংযোগ নেই। আবার চেষ্টা করুন।'
  } : {
    bad: 'Please enter your name and a valid email.', agree: 'Please tick the agreement box.',
    mail: 'Opening your email app to send your details.', sending: 'Sending…',
    okw: 'You are on the list. We will email you at launch.', okv: 'Thank you! We will be in touch about how you can help.',
    dup: 'You have already joined with this email. Thank you!', err: 'Something went wrong. Please try again or email talha@neardonor.com.', off: 'No connection. Please try again.'
  };
  var f = document.getElementById('joinForm'), m = document.getElementById('fmsg'), b = document.getElementById('fbtn');
  if (!f) return;
  function say(t, c) { m.textContent = t; m.className = c || ''; }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = Object.fromEntries(new FormData(f));
    if (d.website) return;
    if (!d.name.trim() || !/^\S+@\S+\.\S+$/.test(d.email)) { say(T.bad, 'err'); return; }
    if (!d.ok) { say(T.agree, 'err'); return; }
    var row = { kind: d.kind, name: d.name.trim(), email: d.email.trim(), phone: d.phone.trim() || null, city: d.city.trim() || null, blood_group: d.blood_group || null, message: d.message.trim() || null };
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      var body = 'Name: ' + row.name + '\nEmail: ' + row.email + '\nCity: ' + (row.city || '') + '\nBlood group: ' + (row.blood_group || '') + '\n\n' + (row.message || '');
      location.href = 'mailto:talha@neardonor.com?subject=' + encodeURIComponent('NearDonor ' + row.kind) + '&body=' + encodeURIComponent(body);
      say(T.mail, 'ok'); return;
    }
    b.disabled = true; say(T.sending);
    fetch(SUPABASE_URL + '/rest/v1/signups', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SUPABASE_ANON_KEY, Authorization: 'Bearer ' + SUPABASE_ANON_KEY, Prefer: 'return=minimal' }, body: JSON.stringify(row) })
      .then(function (r) {
        if (r.ok) { f.reset(); say(row.kind === 'volunteer' ? T.okv : T.okw, 'ok'); }
        else if (r.status === 409) say(T.dup, 'ok');
        else say(T.err, 'err');
      }).catch(function () { say(T.off, 'err'); }).then(function () { b.disabled = false; });
  });
})();
