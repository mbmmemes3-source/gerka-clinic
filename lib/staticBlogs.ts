export interface StaticBlog {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  image: string;
  published: boolean;
  category: string;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const staticBlogs: StaticBlog[] = [
  {
    id: "static-thrush-vs-bv",
    title: "Thrush or BV? How to Tell the Difference",
    slug: "thrush-or-bv-how-to-tell-the-difference",
    category: "Women's Health",
    excerpt: "Itching or unusual discharge that keeps returning isn't always thrush. Learn how to tell the difference between thrush and bacterial vaginosis (BV), their causes, and clinical treatments.",
    image: "/infection.webp",
    published: true,
    featured: false,
    createdAt: new Date("2026-11-28T12:00:00Z"),
    updatedAt: new Date("2026-11-28T12:00:00Z"),
    content: `
      <p class="lead text-xl text-zinc-800 font-normal mb-8">
        Itching or unusual discharge that keeps coming back isn't always thrush. Bacterial vaginosis (BV) can cause similar worries but needs different treatment. A proper check tells you which you're dealing with.
      </p>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">What is Thrush?</h2>
      <p>
        Thrush is an overgrowth of <em>Candida</em>, a yeast that is normally harmless and lives naturally in the vagina. Antibiotics, pregnancy, poorly controlled diabetes, HRT, a weakened immune system or irritated skin can trigger an overgrowth.
      </p>
      <p><strong>Common signs include:</strong></p>
      <ul class="list-disc pl-6 space-y-2 my-4 text-zinc-700">
        <li>White discharge, often like cottage cheese, which usually doesn't smell.</li>
        <li>Itching and irritation around the vulva and vagina.</li>
        <li>Soreness or stinging during sex or when peeing.</li>
      </ul>
      <p>
        Thrush is usually treated with an antifungal tablet, pessary or cream. Some creams can damage condoms and diaphragms, so check before relying on them. (<a href="https://www.nhs.uk/conditions/thrush-in-men-and-women/" target="_blank" rel="noopener noreferrer">NHS: thrush</a>)
      </p>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">What is Bacterial Vaginosis?</h2>
      <p>
        BV is an imbalance of the bacteria that live in the vagina. It isn't classed as a sexually transmitted infection, although sex can trigger it.
      </p>
      <p>
        You might notice thin, watery, greyish-white discharge with a strong fishy smell, especially after sex. Itching and soreness are usually absent, and about half of women with BV have no symptoms.
      </p>
      <p>
        BV is usually treated with antibiotic tablets, gels or creams. Perfumed soaps, intimate washes and douching are best avoided. (<a href="https://www.nhs.uk/conditions/bacterial-vaginosis/" target="_blank" rel="noopener noreferrer">NHS: bacterial vaginosis</a>)
      </p>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">Thrush vs BV at a Glance</h2>
      <div class="overflow-x-auto my-6">
        <table class="w-full border-collapse border border-zinc-200 text-sm md:text-base">
          <thead>
            <tr class="bg-zinc-100 text-zinc-900 text-left">
              <th class="p-3 border border-zinc-200 font-semibold">Feature</th>
              <th class="p-3 border border-zinc-200 font-semibold">Thrush</th>
              <th class="p-3 border border-zinc-200 font-semibold">Bacterial Vaginosis (BV)</th>
            </tr>
          </thead>
          <tbody class="text-zinc-700">
            <tr class="bg-white">
              <td class="p-3 border border-zinc-200 font-medium text-zinc-900">Cause</td>
              <td class="p-3 border border-zinc-200">Yeast overgrowth (<em>Candida</em>)</td>
              <td class="p-3 border border-zinc-200">Bacterial imbalance</td>
            </tr>
            <tr class="bg-[#FAF9F6]">
              <td class="p-3 border border-zinc-200 font-medium text-zinc-900">Typical Discharge</td>
              <td class="p-3 border border-zinc-200">White, often like cottage cheese</td>
              <td class="p-3 border border-zinc-200">Thin, watery, greyish-white</td>
            </tr>
            <tr class="bg-white">
              <td class="p-3 border border-zinc-200 font-medium text-zinc-900">Smell</td>
              <td class="p-3 border border-zinc-200">Usually none</td>
              <td class="p-3 border border-zinc-200">Often strongly fishy</td>
            </tr>
            <tr class="bg-[#FAF9F6]">
              <td class="p-3 border border-zinc-200 font-medium text-zinc-900">Itching or Soreness</td>
              <td class="p-3 border border-zinc-200">Common</td>
              <td class="p-3 border border-zinc-200">Usually absent</td>
            </tr>
            <tr class="bg-white">
              <td class="p-3 border border-zinc-200 font-medium text-zinc-900">Usual Treatment</td>
              <td class="p-3 border border-zinc-200">Antifungal</td>
              <td class="p-3 border border-zinc-200">Antibiotic</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="text-xs text-zinc-500 italic mt-2 mb-6">
        These are typical patterns, not a diagnosis. Symptoms vary, and other conditions can feel similar.
      </p>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">When to Get Checked</h2>
      <p>See a doctor or sexual health clinic if:</p>
      <ul class="list-disc pl-6 space-y-2 my-4 text-zinc-700">
        <li>This is the first time you've had these symptoms.</li>
        <li>Treatment hasn't worked, or symptoms keep returning.</li>
        <li>You're pregnant or breastfeeding.</li>
        <li>You're under 16 or over 60.</li>
        <li>Your immune system is weakened, for example by diabetes, HIV or chemotherapy.</li>
        <li>You think you may have BV.</li>
      </ul>
      <p>
        Getting either infection more than four times in a year is worth a specific conversation about longer-term treatment. A clinician will ask about your symptoms and may examine you or take a swab.
      </p>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">Common Questions</h2>
      <div class="space-y-4 my-6">
        <div class="p-5 rounded-2xl bg-[#FAF9F6] border border-zinc-100">
          <h4 class="font-medium text-zinc-900 mb-1">Can I treat it myself again?</h4>
          <p class="text-zinc-600 text-sm">
            If symptoms are back or haven't cleared, get assessed first. Repeating the wrong treatment won't address the cause.
          </p>
        </div>

        <div class="p-5 rounded-2xl bg-[#FAF9F6] border border-zinc-100">
          <h4 class="font-medium text-zinc-900 mb-1">Does my partner need treatment?</h4>
          <p class="text-zinc-600 text-sm">
            With thrush, only if they have symptoms. With BV, a partner who has a vagina may also need treatment.
          </p>
        </div>

        <div class="p-5 rounded-2xl bg-[#FAF9F6] border border-zinc-100">
          <h4 class="font-medium text-zinc-900 mb-1">Should I use an intimate wash?</h4>
          <p class="text-zinc-600 text-sm">
            Avoid perfumed washes and douches. Gentle external washing is enough.
          </p>
        </div>
      </div>

      <div class="my-10 p-8 rounded-3xl bg-[#FAF9F6] border border-zinc-200">
        <h3 class="text-xl font-light text-zinc-900 mb-2">Book an Appointment at Gerka Clinic</h3>
        <p class="text-zinc-600 text-sm leading-relaxed mb-6">
          If symptoms keep coming back, talk to us. We're open Monday to Saturday, by appointment only.
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-700 mb-6 font-light">
          <div><strong>Phone:</strong> <a href="tel:0878888087" class="hover:underline">087 888 8087</a></div>
          <div><strong>WhatsApp:</strong> <a href="https://wa.me/353899448000" class="hover:underline">089 944 8000</a></div>
          <div><strong>Email:</strong> <a href="mailto:info@gerkaclinic.com" class="hover:underline">info@gerkaclinic.com</a></div>
          <div><strong>Website:</strong> <a href="https://www.gerkaclinic.com" class="hover:underline">www.gerkaclinic.com</a></div>
          <div class="sm:col-span-2"><strong>Address:</strong> 1 Priory Office Park, Stillorgan Road, Dublin, A94 NH31</div>
        </div>

        <div class="pt-2">
          <a 
            href="/womens-health" 
            class="btn-cta inline-block px-7 py-3.5 rounded-full bg-zinc-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-md"
            style="color: #ffffff !important; text-decoration: none !important;"
          >
            Explore Women's Health Services →
          </a>
        </div>
      </div>

      <p class="text-xs text-zinc-400 italic">
        This article is general information and doesn't replace medical advice.
      </p>
    `
  },
  {
    id: "static-vanquish-vs-desobody",
    title: "Non-Surgical Fat Reduction & Body Contouring: Vanquish ME vs. DesoBody",
    slug: "non-surgical-fat-reduction-body-contouring-vanquish-me-vs-desobody",
    category: "Body Contouring",
    excerpt: "Looking to target stubborn fat in Dublin without surgery? Compare BTL Vanquish ME® contact-free radiofrequency body sculpting and DesoBody® fat-dissolving injectables to see which suits your body goals.",
    image: "/blog-vanquish-desobody.jpg",
    published: true,
    featured: true,
    createdAt: new Date("2026-12-04T00:30:00Z"),
    updatedAt: new Date("2026-12-04T00:30:00Z"),
    content: `
      <p class="lead text-xl text-zinc-800 font-normal mb-8">
        Even with a balanced diet and consistent exercise, localised pockets of fat around the abdomen, flanks, thighs, or chin can be remarkably stubborn. At Gerka Clinic in Dublin, two of our most sought-after non-surgical body contouring solutions are <strong>BTL Vanquish ME®</strong> and <strong>DesoBody® fat-dissolving injectables</strong>. While both permanently eliminate targeted fat cells without surgery, they work in very different ways—and choosing the right one depends on your body, goals, and lifestyle.
      </p>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">What Is BTL Vanquish ME®?</h2>
      <p>
        <a href="/body/vanquish">Vanquish ME® by BTL Aesthetics</a> is an FDA-cleared, CE-marked, <strong>contact-free</strong> body contouring system that uses selective radiofrequency (RF) energy to gently heat and disrupt fat cells across larger body zones—without touching your skin, without needles, and without anaesthesia.
      </p>
      <p>
        Because fat tissue has different electrical impedance than skin and muscle, Vanquish ME® selectively targets the subcutaneous fat layer while keeping surrounding skin and deeper tissues comfortable and protected. Over the following weeks, your lymphatic system naturally clears the disrupted fat cells.
      </p>
      <ul class="list-disc pl-6 space-y-2 my-4 text-zinc-700">
        <li><strong>Best for:</strong> Broader, larger areas such as the full abdomen, waist and flanks ("love handles"), thighs, upper arms, and back fat.</li>
        <li><strong>Session time:</strong> 45 minutes per session—completely hands-free and comfortable.</li>
        <li><strong>Downtime:</strong> Zero downtime. You can return to work, driving, or the gym immediately.</li>
        <li><strong>Pricing at Gerka Clinic:</strong> €200 per session, or €600 for a package of 4 sessions.</li>
      </ul>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">What Are DesoBody® (and DesoFace®) Injectables?</h2>
      <p>
        <a href="/body/desobody">DesoBody®</a> is a next-generation medical fat-dissolving injectable formulated with sodium deoxycholate to target smaller, well-defined pockets of stubborn fat. Through a controlled biological process called <strong>adipocytolysis</strong>, the solution breaks down fat cell membranes so the body can metabolise and eliminate them naturally over 4 to 6 weeks.
      </p>
      <p>
        For delicate facial areas such as a double chin or jawline fullness, its sister formulation, <strong>DesoFace®</strong>, is used with precision grid-mapping for balanced, natural-looking definition.
      </p>
      <ul class="list-disc pl-6 space-y-2 my-4 text-zinc-700">
        <li><strong>Best for:</strong> Sculpting smaller, pinchable, stubborn pockets—such as lower belly pooch, bra-line fat, inner/outer thighs, upper arms ("bat wings"), knees, back rolls, or double chin.</li>
        <li><strong>Procedure:</strong> Detailed medical mapping followed by a series of fine, targeted micro-injections (numbing can be used for comfort).</li>
        <li><strong>Downtime:</strong> Minimal—expect mild localised swelling, redness, or tenderness for 24–72 hours as the fat-clearing response begins.</li>
        <li><strong>Results timeline:</strong> Progressive, visible contouring appears over 4–6 weeks.</li>
      </ul>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">Vanquish ME® vs. DesoBody® at a Glance</h2>
      <div class="overflow-x-auto my-6">
        <table class="w-full border-collapse border border-zinc-200 text-sm md:text-base">
          <thead>
            <tr class="bg-zinc-100 text-zinc-900 text-left">
              <th class="p-3 border border-zinc-200 font-semibold">Feature</th>
              <th class="p-3 border border-zinc-200 font-semibold">BTL Vanquish ME®</th>
              <th class="p-3 border border-zinc-200 font-semibold">DesoBody® / DesoFace®</th>
            </tr>
          </thead>
          <tbody class="text-zinc-700">
            <tr class="bg-white">
              <td class="p-3 border border-zinc-200 font-medium text-zinc-900">Technology</td>
              <td class="p-3 border border-zinc-200">Contact-free Selective Radiofrequency</td>
              <td class="p-3 border border-zinc-200">Medical fat-dissolving injectable (adipocytolysis)</td>
            </tr>
            <tr class="bg-[#FAF9F6]">
              <td class="p-3 border border-zinc-200 font-medium text-zinc-900">Ideal Coverage</td>
              <td class="p-3 border border-zinc-200">Larger, broader zones (abdomen, flanks, thighs)</td>
              <td class="p-3 border border-zinc-200">Smaller, localised pockets (chin, bra line, knees, lower belly)</td>
            </tr>
            <tr class="bg-white">
              <td class="p-3 border border-zinc-200 font-medium text-zinc-900">Needles?</td>
              <td class="p-3 border border-zinc-200">No — 100% needle-free &amp; non-contact</td>
              <td class="p-3 border border-zinc-200">Yes — precise micro-injections</td>
            </tr>
            <tr class="bg-[#FAF9F6]">
              <td class="p-3 border border-zinc-200 font-medium text-zinc-900">Downtime</td>
              <td class="p-3 border border-zinc-200">None (mild warmth during session)</td>
              <td class="p-3 border border-zinc-200">1–3 days mild swelling &amp; tenderness</td>
            </tr>
            <tr class="bg-white">
              <td class="p-3 border border-zinc-200 font-medium text-zinc-900">Results</td>
              <td class="p-3 border border-zinc-200">Gradual reduction across a 4-session course</td>
              <td class="p-3 border border-zinc-200">Progressive reduction over 4–6 weeks</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">Can You Combine Both Treatments?</h2>
      <p>
        Yes. Many patients achieve their best silhouette through a bespoke combination plan—using <strong>Vanquish ME®</strong> to reduce overall abdominal or flank volume without downtime, followed by <strong>DesoBody®</strong> to fine-tune smaller, resistant pockets such as the lower belly, bra bulge, or inner thighs. Neither treatment is a weight-loss substitute; both are precision body-contouring protocols designed for patients close to their target weight.
      </p>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">Frequently Asked Questions</h2>
      <div class="space-y-4 my-6">
        <div class="p-5 rounded-2xl bg-[#FAF9F6] border border-zinc-100">
          <h4 class="font-medium text-zinc-900 mb-1">Are the fat reduction results permanent?</h4>
          <p class="text-zinc-600 text-sm">
            Yes. Fat cells eliminated through Vanquish ME® or DesoBody® do not regenerate. Maintaining a stable weight with healthy nutrition and activity preserves your sculpted contours long-term.
          </p>
        </div>

        <div class="p-5 rounded-2xl bg-[#FAF9F6] border border-zinc-100">
          <h4 class="font-medium text-zinc-900 mb-1">Which treatment should I choose if I hate needles?</h4>
          <p class="text-zinc-600 text-sm">
            BTL Vanquish ME® is completely needle-free and contact-free—the applicator hovers comfortably above the treatment area while delivering gentle thermal energy.
          </p>
        </div>

        <div class="p-5 rounded-2xl bg-[#FAF9F6] border border-zinc-100">
          <h4 class="font-medium text-zinc-900 mb-1">How do I know which option fits my body best?</h4>
          <p class="text-zinc-600 text-sm">
            Every body contouring journey at Gerka Clinic begins with a medical assessment where we evaluate tissue thickness, skin laxity, and target areas to recommend the safest, most effective protocol.
          </p>
        </div>
      </div>

      <div class="my-10 p-8 rounded-3xl bg-[#FAF9F6] border border-zinc-200">
        <h3 class="text-xl font-light text-zinc-900 mb-2">Book Your Body Contouring Assessment in Dublin</h3>
        <p class="text-zinc-600 text-sm leading-relaxed mb-6">
          Ready to sculpt stubborn areas safely under doctor-led care? Visit Gerka Clinic at 1 Priory Office Park, Stillorgan Road, Dublin (A94 NH31), open Monday to Saturday by appointment.
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-700 mb-6 font-light">
          <div><strong>Phone:</strong> <a href="tel:0878888087" class="hover:underline">087 888 8087</a></div>
          <div><strong>WhatsApp:</strong> <a href="https://wa.me/353899448000" class="hover:underline">089 944 8000</a></div>
          <div><strong>Email:</strong> <a href="mailto:info@gerkaclinic.com" class="hover:underline">info@gerkaclinic.com</a></div>
          <div><strong>Website:</strong> <a href="https://www.gerkaclinic.com" class="hover:underline">www.gerkaclinic.com</a></div>
        </div>

        <div class="flex flex-wrap gap-3 pt-2">
          <a 
            href="/fat-reduction" 
            class="btn-cta inline-block px-7 py-3.5 rounded-full bg-zinc-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-md"
            style="color: #ffffff !important; text-decoration: none !important;"
          >
            Explore Fat Reduction →
          </a>
          <a 
            href="/body/vanquish" 
            class="inline-block px-6 py-3.5 rounded-full border border-zinc-300 bg-white text-zinc-900 text-xs font-bold uppercase tracking-widest hover:bg-zinc-50 transition-all"
            style="text-decoration: none !important;"
          >
            Vanquish ME®
          </a>
          <a 
            href="/body/desobody" 
            class="inline-block px-6 py-3.5 rounded-full border border-zinc-300 bg-white text-zinc-900 text-xs font-bold uppercase tracking-widest hover:bg-zinc-50 transition-all"
            style="text-decoration: none !important;"
          >
            DesoBody®
          </a>
        </div>
      </div>

      <p class="text-xs text-zinc-400 italic">
        This article provides general information and does not replace a personal medical consultation.
      </p>
    `
  },
  {
    id: "static-polynucleotides-profhilo-sunekos",
    title: "Polynucleotides vs. Profhilo vs. Sunekos: The Complete Guide to Regenerative Skin Boosters",
    slug: "polynucleotides-vs-profhilo-vs-sunekos-skin-boosters-dublin",
    category: "Facial Aesthetics",
    excerpt: "Comparing Polynucleotides, Profhilo®, and Sunekos® in Dublin? Discover how each regenerative skin booster works, pricing, ideal treatment areas, and which option delivers the most natural glow.",
    image: "/blog-skin-boosters.jpg",
    published: true,
    featured: true,
    createdAt: new Date("2026-12-09T11:30:00Z"),
    updatedAt: new Date("2026-12-09T11:30:00Z"),
    content: `
      <p class="lead text-xl text-zinc-800 font-normal mb-8">
        Aesthetic medicine in Ireland is shifting away from heavy volume and toward <strong>regenerative aesthetics</strong>—treatments that restore hydration, elasticity, and cellular vitality without changing your natural facial structure. At Gerka Clinic in Dublin, three of our most requested injectable skin boosters are <strong>Polynucleotides</strong>, <strong>Profhilo®</strong>, and <strong>Sunekos®</strong>. Here is how they differ and how to know which protocol is right for your skin.
      </p>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">1. Polynucleotides: Cellular Repair &amp; Under-Eye Rejuvenation</h2>
      <p>
        <a href="/face/polynucleotides">Polynucleotides</a> are highly purified, biocompatible DNA fractions that act as biological messengers. Rather than simply hydrating or adding volume, they stimulate fibroblast activity—encouraging your skin to repair tissue, calm inflammation, and produce fresh collagen and elastin from within.
      </p>
      <ul class="list-disc pl-6 space-y-2 my-4 text-zinc-700">
        <li><strong>Best for:</strong> Delicate under-eye dark circles, fine lines, fragile or crepey skin, and overall facial radiance.</li>
        <li><strong>Session time:</strong> 20–30 minutes with minimal downtime.</li>
        <li><strong>Pricing at Gerka Clinic:</strong> €220 per session (Eyes or Face).</li>
      </ul>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">2. Profhilo®: Deep Bio-Remodelling &amp; Skin Firming</h2>
      <p>
        <a href="/face/profhilo">Profhilo®</a> contains one of the highest concentrations of stabilised hyaluronic acid available in aesthetic medicine. Unlike dermal fillers, it spreads evenly beneath the dermis to deliver intense hydration and trigger <strong>bio-remodelling</strong> of collagen and elastin—improving firmness and glow without altering facial contours.
      </p>
      <ul class="list-disc pl-6 space-y-2 my-4 text-zinc-700">
        <li><strong>Best for:</strong> Overall skin laxity, dullness, dehydration, fine lines on the face, neck, and hands.</li>
        <li><strong>Protocol &amp; duration:</strong> Typically 2 sessions spaced 4 weeks apart; 15–20 minutes per appointment.</li>
        <li><strong>Pricing at Gerka Clinic:</strong> €320 per session (Face, Neck, or Hands).</li>
      </ul>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">3. Sunekos®: Extracellular Matrix (ECM) &amp; Amino Acid Hydration</h2>
      <p>
        <a href="/face/sunekos">Sunekos®</a> combines non-crosslinked hyaluronic acid with a patented blend of essential amino acids. This targeted formula nourishes the <strong>Extracellular Matrix (ECM)</strong>, making it ideal for restoring elasticity, smoothing fine crepey lines, and brightening tired-looking skin without adding bulk.
      </p>
      <ul class="list-disc pl-6 space-y-2 my-4 text-zinc-700">
        <li><strong>Best for:</strong> Crepey under-eye skin, fine lines around the eyes and mouth, loss of firmness, and dull complexion.</li>
        <li><strong>Protocol &amp; duration:</strong> Typically 3–4 sessions spaced 7–10 days apart; 20–30 minutes per session.</li>
        <li><strong>Pricing at Gerka Clinic:</strong> €280 per single session, or €740 for a package of 3.</li>
      </ul>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">Polynucleotides vs. Profhilo® vs. Sunekos® at a Glance</h2>
      <div class="overflow-x-auto my-6">
        <table class="w-full border-collapse border border-zinc-200 text-sm md:text-base">
          <thead>
            <tr class="bg-zinc-100 text-zinc-900 text-left">
              <th class="p-3 border border-zinc-200 font-semibold">Feature</th>
              <th class="p-3 border border-zinc-200 font-semibold">Polynucleotides</th>
              <th class="p-3 border border-zinc-200 font-semibold">Profhilo®</th>
              <th class="p-3 border border-zinc-200 font-semibold">Sunekos®</th>
            </tr>
          </thead>
          <tbody class="text-zinc-700">
            <tr class="bg-white">
              <td class="p-3 border border-zinc-200 font-medium text-zinc-900">Key Active</td>
              <td class="p-3 border border-zinc-200">Purified DNA fractions</td>
              <td class="p-3 border border-zinc-200">High-concentration Hyaluronic Acid</td>
              <td class="p-3 border border-zinc-200">Hyaluronic Acid + Amino Acids</td>
            </tr>
            <tr class="bg-[#FAF9F6]">
              <td class="p-3 border border-zinc-200 font-medium text-zinc-900">Primary Action</td>
              <td class="p-3 border border-zinc-200">Cellular tissue repair &amp; fibroblast stimulation</td>
              <td class="p-3 border border-zinc-200">Deep hydration &amp; skin bio-remodelling</td>
              <td class="p-3 border border-zinc-200">Extracellular Matrix (ECM) regeneration</td>
            </tr>
            <tr class="bg-white">
              <td class="p-3 border border-zinc-200 font-medium text-zinc-900">Standout Area</td>
              <td class="p-3 border border-zinc-200">Under-eyes (dark circles) &amp; full face</td>
              <td class="p-3 border border-zinc-200">Full face, neck &amp; hands</td>
              <td class="p-3 border border-zinc-200">Under-eyes, fine lines &amp; crepey skin</td>
            </tr>
            <tr class="bg-[#FAF9F6]">
              <td class="p-3 border border-zinc-200 font-medium text-zinc-900">Session Time</td>
              <td class="p-3 border border-zinc-200">20–30 min</td>
              <td class="p-3 border border-zinc-200">15–20 min</td>
              <td class="p-3 border border-zinc-200">20–30 min</td>
            </tr>
            <tr class="bg-white">
              <td class="p-3 border border-zinc-200 font-medium text-zinc-900">Clinic Pricing</td>
              <td class="p-3 border border-zinc-200">€220 / session</td>
              <td class="p-3 border border-zinc-200">€320 / session</td>
              <td class="p-3 border border-zinc-200">€280 / session (€740 for 3)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">Which Skin Booster Should You Choose?</h2>
      <ul class="list-disc pl-6 space-y-2 my-4 text-zinc-700">
        <li><strong>Choose Polynucleotides</strong> if your main concern is tired under-eyes, dark circles, inflammation, or fragile skin needing cellular repair.</li>
        <li><strong>Choose Profhilo®</strong> if your skin feels dehydrated, slack, or dull across the cheeks, jawline, neck, or hands and you want firmer, dewy bounce.</li>
        <li><strong>Choose Sunekos®</strong> if you want to soften fine crepey lines around the eyes or mouth while restoring natural luminosity without puffiness.</li>
      </ul>
      <p>
        We also offer <a href="/face/skinvive">Skinvive™</a> micro-droplet hydration and bespoke <a href="/skin-boosters-dublin">skin booster packages</a> in Dublin, which can be safely combined with medical facials or radiofrequency tightening depending on your skin goals.
      </p>

      <h2 class="text-2xl font-light text-zinc-900 mt-10 mb-4 tracking-tight">Frequently Asked Questions</h2>
      <div class="space-y-4 my-6">
        <div class="p-5 rounded-2xl bg-[#FAF9F6] border border-zinc-100">
          <h4 class="font-medium text-zinc-900 mb-1">Will skin boosters change my facial shape or make me look "overfilled"?</h4>
          <p class="text-zinc-600 text-sm">
            No. Unlike cross-linked dermal fillers, Polynucleotides, Profhilo®, and Sunekos® do not add artificial volume or alter your facial proportions. They work within your own tissue to improve skin quality, elasticity, and hydration naturally.
          </p>
        </div>

        <div class="p-5 rounded-2xl bg-[#FAF9F6] border border-zinc-100">
          <h4 class="font-medium text-zinc-900 mb-1">How much downtime is involved?</h4>
          <p class="text-zinc-600 text-sm">
            Downtime is minimal. You may notice small injection bumps or mild redness for a few hours (or up to 24 hours around delicate eye tissue), after which skin settles smoothly.
          </p>
        </div>

        <div class="p-5 rounded-2xl bg-[#FAF9F6] border border-zinc-100">
          <h4 class="font-medium text-zinc-900 mb-1">When will I see results?</h4>
          <p class="text-zinc-600 text-sm">
            Hydration and brightness often appear within 1–2 weeks, while deeper collagen and elastin regeneration continues progressively over 4–8 weeks following your course.
          </p>
        </div>
      </div>

      <div class="my-10 p-8 rounded-3xl bg-[#FAF9F6] border border-zinc-200">
        <h3 class="text-xl font-light text-zinc-900 mb-2">Book a Skin Booster Consultation in Dublin</h3>
        <p class="text-zinc-600 text-sm leading-relaxed mb-6">
          Unsure which regenerative skin booster suits your skin best? Book a medical skin assessment at Gerka Clinic, 1 Priory Office Park, Stillorgan Road, Dublin (A94 NH31), open Monday to Saturday by appointment.
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-700 mb-6 font-light">
          <div><strong>Phone:</strong> <a href="tel:0878888087" class="hover:underline">087 888 8087</a></div>
          <div><strong>WhatsApp:</strong> <a href="https://wa.me/353899448000" class="hover:underline">089 944 8000</a></div>
          <div><strong>Email:</strong> <a href="mailto:info@gerkaclinic.com" class="hover:underline">info@gerkaclinic.com</a></div>
          <div><strong>Website:</strong> <a href="https://www.gerkaclinic.com" class="hover:underline">www.gerkaclinic.com</a></div>
        </div>

        <div class="flex flex-wrap gap-3 pt-2">
          <a 
            href="/skin-boosters-dublin" 
            class="btn-cta inline-block px-7 py-3.5 rounded-full bg-zinc-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-md"
            style="color: #ffffff !important; text-decoration: none !important;"
          >
            Explore Skin Boosters →
          </a>
          <a 
            href="/face/polynucleotides" 
            class="inline-block px-5 py-3.5 rounded-full border border-zinc-300 bg-white text-zinc-900 text-xs font-bold uppercase tracking-widest hover:bg-zinc-50 transition-all"
            style="text-decoration: none !important;"
          >
            Polynucleotides
          </a>
          <a 
            href="/face/profhilo" 
            class="inline-block px-5 py-3.5 rounded-full border border-zinc-300 bg-white text-zinc-900 text-xs font-bold uppercase tracking-widest hover:bg-zinc-50 transition-all"
            style="text-decoration: none !important;"
          >
            Profhilo®
          </a>
          <a 
            href="/face/sunekos" 
            class="inline-block px-5 py-3.5 rounded-full border border-zinc-300 bg-white text-zinc-900 text-xs font-bold uppercase tracking-widest hover:bg-zinc-50 transition-all"
            style="text-decoration: none !important;"
          >
            Sunekos®
          </a>
        </div>
      </div>

      <p class="text-xs text-zinc-400 italic">
        This article provides general educational information and does not replace a personal medical consultation.
      </p>
    `
  }
];
