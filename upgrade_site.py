# Copyright © 2026 Devin B. Royal. All Rights Reserved.
"""Upgrade java1kind.xyz static site: real forms (FormSubmit AJAX ->
Java1kind@programmer.net), Pricing section with live $129.35 Stripe link,
Request a Quote section, nav/footer fixes. Surgical string replacements."""
import sys

STRIPE_199 = "https://buy.stripe.com/4gM28tdsQ6SgbdA4XcdQQ0k"
ENDPOINT = "https://formsubmit.co/ajax/Java1kind@programmer.net"

FORM_JS = """
<script>
(function(){
  var ENDPOINT = "%s";
  function wire(form){
    if(!form) return;
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function(ev){
      ev.preventDefault();
      if(!form.checkValidity()){ form.reportValidity(); return; }
      var data = {};
      new FormData(form).forEach(function(v,k){ data[k]=v; });
      data._subject = form.getAttribute('data-subject') || 'JAVA1KIND.xyz form submission';
      data._template = 'table';
      data._captcha = 'false';
      status.textContent = 'Sending...';
      fetch(ENDPOINT, {method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'}, body: JSON.stringify(data)})
      .then(function(r){ if(!r.ok) throw new Error('send failed'); return r.json(); })
      .then(function(){ status.textContent = 'Received. Your message was sent to JAVA1KIND - expect a reply at the email address you provided.'; form.reset(); })
      .catch(function(){ status.textContent = 'The form could not send just now. Please email Java1kind@programmer.net directly and mention this form.'; });
    });
  }
  document.querySelectorAll('.lead-wire-form').forEach(wire);
})();
</script>
""" % ENDPOINT

idx = open('index.html', encoding='utf-8').read()
orig = idx

# 1) Nav: add Pricing + Quote links
idx = idx.replace('<a href="#ecosystem">Ecosystem</a>',
                  '<a href="#ecosystem">Ecosystem</a>\n      <a href="#pricing">Pricing</a>\n      <a href="#quote">Quote</a>')

# 2) Pricing + Quote sections inserted before contact section
pricing_quote = """
    <section id="pricing" class="market-section reveal">
      <div>
        <p class="eyebrow">Published pricing</p>
        <h2>Prices on the page. No &quot;call for pricing.&quot;</h2>
        <p>Fixed-price where the work is fixed. Scoped quotes where it is not - request one below and it lands directly in the JAVA1KIND inbox.</p>
      </div>
      <div class="offer-stack">
        <div class="offer-card tilt-card">
          <h3>API Integration &amp; Repair Diagnostic</h3>
          <p>Root-cause review of your API or integration problem, a written diagnostic report, and a recommended repair plan. Implementation quoted separately.</p>
          <strong>$129.35 fixed</strong>
          <p><a class="button primary magnetic" href="%s" target="_blank" rel="noopener">Buy the Diagnostic - $129.35</a></p>
        </div>
        <div class="offer-card tilt-card">
          <h3>Revenue Sentinel</h3>
          <p>Website reliability monitoring with evidence-backed findings. Starter monitoring $49/week; one-time Professional Website Reliability Assessment $99.</p>
          <strong>From $49/week</strong>
          <p><a class="button ghost magnetic" href="https://sentinel.java1kind.xyz" target="_blank" rel="noopener">Visit Revenue Sentinel</a></p>
        </div>
        <div class="offer-card tilt-card">
          <h3>API Factory Licensing</h3>
          <p>Proof of Concept: $15,000 one-time, 30 days, fully credited toward Professional. Professional: $75,000/yr. Enterprise: $250,000/yr.</p>
          <strong>PoC $15,000</strong>
          <p><a class="button ghost magnetic" href="#quote">Request a Quote</a></p>
        </div>
      </div>
    </section>

    <section id="quote" class="contact-section reveal">
      <div>
        <p class="eyebrow">Request a quote</p>
        <h2>Tell us the work. Get a real quote back.</h2>
        <p>This form goes straight to <a href="mailto:Java1kind@programmer.net">Java1kind@programmer.net</a>. Quotes are scoped from your actual requirements - no placeholder pricing, no obligation.</p>
      </div>
      <form class="contact-card tilt-card lead-wire-form" data-subject="JAVA1KIND.xyz - Quote Request">
        <label>Your name
          <input name="name" type="text" autocomplete="name" required placeholder="Full name">
        </label>
        <label>Work email
          <input name="email" type="email" autocomplete="email" required placeholder="you@company.com">
        </label>
        <label>Company
          <input name="company" type="text" autocomplete="organization" required placeholder="Company or organization">
        </label>
        <label>What do you need?
          <select name="service">
            <option>API Integration &amp; Repair Diagnostic - $129.35 fixed</option>
            <option>Revenue Sentinel - monitoring / assessment</option>
            <option>API Factory - Paid Pilot / Proof of Concept</option>
            <option>API Factory - Professional license ($75,000/yr)</option>
            <option>API Factory - Enterprise license ($250,000/yr)</option>
            <option>Software licensing / OEM / white-label</option>
            <option>Technology acquisition discussion</option>
            <option>Something else</option>
          </select>
        </label>
        <label>Budget range
          <select name="budget">
            <option>Under $1,000</option>
            <option>$1,000 - $5,000</option>
            <option>$5,000 - $15,000</option>
            <option>$15,000 - $75,000</option>
            <option>$75,000+</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label>Timeline
          <select name="timeline">
            <option>As soon as possible</option>
            <option>2 - 4 weeks</option>
            <option>1 - 3 months</option>
            <option>Exploring options</option>
          </select>
        </label>
        <label>Project details
          <textarea name="details" rows="5" required placeholder="What are you building or fixing, what is it worth to you, and what does success look like?"></textarea>
        </label>
        <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">
        <button class="button primary magnetic" type="submit">Request My Quote</button>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
    </section>
""" % STRIPE_199
idx = idx.replace('    <section id="contact" class="contact-section reveal">',
                  pricing_quote + '\n    <section id="contact" class="contact-section reveal">', 1)

# 3) Replace the broken mailto form with a real wired form
old_form_start = idx.index('<form class="contact-card tilt-card" action="mailto:')
old_form_end = idx.index('</form>', old_form_start) + len('</form>')
new_form = """<form class="contact-card tilt-card lead-wire-form" data-subject="JAVA1KIND.xyz - Start a Conversation">
        <label>Your name
          <input name="name" type="text" autocomplete="name" required placeholder="Full name">
        </label>
        <label>Work email
          <input name="email" type="email" autocomplete="email" required placeholder="you@company.com">
        </label>
        <label>Company (optional)
          <input name="company" type="text" autocomplete="organization" placeholder="Company or organization">
        </label>
        <label>
          I am interested in
          <select name="interest">
            <option>Paid API Factory pilot</option>
            <option>API Integration &amp; Repair Diagnostic - $129.35</option>
            <option>Revenue Sentinel monitoring</option>
            <option>Enterprise licensing</option>
            <option>Technology acquisition discussion</option>
            <option>Revenue partner / 25% referral</option>
            <option>Enterprise private deployment</option>
            <option>White-label API delivery</option>
          </select>
        </label>
        <label>
          Message
          <textarea name="message" rows="5" required placeholder="Tell me what API, buyer, agency client, or enterprise opportunity you have."></textarea>
        </label>
        <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">
        <button class="button primary magnetic" type="submit">Start Conversation</button>
        <p class="form-status" role="status" aria-live="polite"></p>
        <p>Prefer email? Write to <a href="mailto:Java1kind@programmer.net">Java1kind@programmer.net</a> - this form delivers to the same inbox.</p>
      </form>"""
idx = idx[:old_form_start] + new_form + idx[old_form_end:]

# 4) Footer: add contact email line
idx = idx.replace('<span>All Rights Reserved. | Actively Engineering.</span>',
                    '<span>All Rights Reserved. | Actively Engineering.</span>\n    <span><a href="mailto:Java1kind@programmer.net">Java1kind@programmer.net</a> | <a href="#quote">Request a Quote</a> | <a href="#pricing">Pricing</a></span>')

# 5) Form JS before </body>
idx = idx.replace('</body>', FORM_JS + '</body>', 1)
assert idx != orig and 'mailto:devin-royal@java1kind.org' not in idx
open('index.html', 'w', encoding='utf-8').write(idx)
print('index.html upgraded, bytes:', len(idx))

# ---- PromptForge ----
pf = open('promptforge/index.html', encoding='utf-8').read()
pf_orig = pf
pf = pf.replace('Use this form as a Cloudflare-ready front-end. Connect it later to Formspree, Basin, Tally, HubSpot, or a Cloudflare Worker endpoint.',
                'This form delivers straight to the JAVA1KIND inbox at Java1kind@programmer.net - expect a reply at the email you provide.')
pf = pf.replace('<form id="lead-form" class="lead-form" novalidate>',
                '<form id="lead-form" class="lead-form lead-wire-form" data-subject="PromptForge (java1kind.xyz) - Build Request">')
pf = pf.replace('<button class="button primary" type="submit">Generate Request Summary</button>',
                '<button class="button primary" type="submit">Send Request</button>')
# add summary note: existing script.js generates a local summary too; keep it.
if 'formsubmit.co' not in pf:
    pf = pf.replace('</body>', FORM_JS + '</body>', 1)
assert pf != pf_orig
open('promptforge/index.html', 'w', encoding='utf-8').write(pf)
print('promptforge/index.html upgraded, bytes:', len(pf))
# Copyright © 2026 Devin B. Royal. All Rights Reserved.
