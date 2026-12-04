
(function () {

    const f = document.getElementById('booking-form');
    if (!f) return;

    // Populate room categories
    const sel = f.room;

    ROOMS.forEach(r => {
        sel.add(new Option(r.name, r.name));
    });

    // Select room from URL
    const q = new URLSearchParams(location.search).get('room');
    const m = ROOMS.find(r => r.id === q);

    if (m) sel.value = m.name;

    // Set minimum booking date
    const today = new Date().toISOString().slice(0, 10);

    f.checkin.min = today;
    f.checkout.min = today;

    f.checkin.addEventListener('change', () => {
        f.checkout.min = f.checkin.value || today;

        if (f.checkout.value && f.checkout.value <= f.checkin.value) {
            f.checkout.value = '';
        }
    });

    // Validation helper
    const err = (n, t) => {
        const e = f.querySelector(`[data-for="${n}"]`);
        if (e) e.textContent = t;
        return !t;
    };

    // Booking form submission
    f.addEventListener('submit', async e => {

        e.preventDefault();

        let ok = true;

        const v = n => f[n].value.trim();

        // Validate fields
        ok &= err('name', v('name') ? '' : 'Enter your name.');

        ok &= err(
            'email',
            /^\S+@\S+\.\S+$/.test(v('email'))
                ? ''
                : 'Enter a valid email.'
        );

        ok &= err(
            'phone',
            /^[+\d][\d\s-]{8,14}$/.test(v('phone'))
                ? ''
                : 'Enter a valid mobile number.'
        );

        ok &= err('checkin', v('checkin') ? '' : 'Choose a check-in date.');

        ok &= err(
            'checkout',
            v('checkout') && v('checkout') > v('checkin')
                ? ''
                : 'Check-out must be after check-in.'
        );

        ok &= err('room', v('room') ? '' : 'Choose a room category.');

        if (!ok) {
            f.querySelector('.err:not(:empty)')
                ?.scrollIntoView({ block: 'center' });
            return;
        }

        // Collect booking details
        const d = {
            guest_name: v('name'),
            email: v('email'),
            phone: v('phone'),
            check_in: v('checkin'),
            check_out: v('checkout'),
            adults: Number(f.adults.value),
            children: Number(f.children.value),
            room_category: v('room'),
            rooms: Number(f.rooms.value),
            requests: v('requests'),
            status: 'pending'
        };

        // Disable button during submission
        const button = f.querySelector('[type="submit"]');
        const originalText = button.textContent;

        button.disabled = true;
        button.textContent = 'Processing...';

        let saved = false;

        try {

            // Save enquiry to Supabase
            if (window.sb) {

                const { error } = await sb
                    .from('booking_enquiries')
                    .insert(d);

                if (error) {
                    console.error('Supabase error:', error);
                } else {
                    saved = true;
                }

            }

        } catch (error) {
            console.error('Booking error:', error);
        }

        // Prepare WhatsApp message
        const wa = `
ðŸ¡ LE SITARA - BOOKING ENQUIRY

Hello Le Sitara!

I would like to enquire about booking a room.

â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
ðŸ‘¤ GUEST DETAILS
â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”

Name: ${d.guest_name}
Email: ${d.email}
Mobile: ${d.phone}

â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
ðŸ“… BOOKING DETAILS
â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”

Check-in: ${d.check_in}
Check-out: ${d.check_out}

Adults: ${d.adults}
Children: ${d.children}
Number of Rooms: ${d.rooms}

Room Category: ${d.room_category}

â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
ðŸ“ SPECIAL REQUESTS
â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”

${d.requests || 'None'}

Please confirm room availability and pricing.

Thank you!
        `.trim();

        const whatsappURL =
            `https://wa.me/${SITARA.whatsapp}?text=${encodeURIComponent(wa)}`;

        // Show confirmation information
        document.getElementById('booking-result').innerHTML = `
            <div class="ok">

                <h3>Thank you, ${d.guest_name.replace(/[&<>"']/g, c => ({
                    '&': '&amp;',
                    '<': '&lt;',
                    '>': '&gt;',
                    '"': '&quot;',
                    "'": '&#39;'
                })[c])}!</h3>

                <p>
                    ${saved
                        ? 'Your booking enquiry has been saved successfully.'
                        : 'Your enquiry is ready. Please send it through WhatsApp.'
                    }
                </p>

                <p>
                    Our team will check availability and confirm your booking.
                </p>

                <p style="margin-top:1.2rem">

                    <a class="btn btn-primary"
                       href="${whatsappURL}"
                       target="_blank"
                       rel="noopener">

                       Send Booking Enquiry on WhatsApp â†’

                    </a>

                </p>

                <p class="meta" style="margin-top:12px">
                    Your booking is not confirmed until Le Sitara
                    verifies availability.
                </p>

            </div>
        `;

        // Hide form after successful processing
        f.classList.add('hidden');

        // Restore button state
        button.disabled = false;
        button.textContent = originalText;

    });

})();
```
