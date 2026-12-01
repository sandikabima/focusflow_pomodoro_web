import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Volume2,
  WifiOff,
  BarChart3,
  Smartphone,
  Crown,
  ShieldCheck,
  ArrowLeft,
  ChevronDown,
  Check,
  Mail,
} from "lucide-react";

const AMBIENT_SOUNDS = [
  "Rain",
  "Ocean",
  "Cafe",
  "Fire",
  "Forest",
  "Thunder",
  "Brown Noise",
  "Library",
];

const FAQS = [
  {
    q: "Does Focus Flow require an internet connection or account?",
    a: "No. Focus Flow is 100% offline-first. Your timer presets, sound preferences, and focus statistics stay locally on your device without account sign-up.",
  },
  {
    q: "Is Focus Flow Pro a recurring subscription?",
    a: "No. Focus Flow Pro is a single one-time purchase ($2.99) that unlocks all 8 ambient soundscapes and removes ads permanently.",
  },
  {
    q: "Can I customize Focus and Break durations?",
    a: "Yes. You can adjust Focus, Short Break, and Long Break intervals in Timer Settings and keep your screen awake during active sessions.",
  },
  {
    q: "What happens to local statistics if I uninstall the app?",
    a: "Because Focus Flow stores data locally without external tracking servers, uninstalling or clearing app storage removes local session data.",
  },
];

function FocusFlowLogo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#141715" />
      <circle
        cx="32"
        cy="32"
        r="24"
        stroke="#84A98C"
        strokeWidth="2.5"
        strokeOpacity="0.85"
      />
      <path
        d="M22 18H42C43.5 18 44.3 19.7 43.3 20.9L33.5 32L43.3 43.1C44.3 44.3 43.5 46 42 46H22C20.5 46 19.7 44.3 20.7 43.1L30.5 32L20.7 20.9C19.7 19.7 20.5 18 22 18Z"
        fill="#84A98C"
        fillOpacity="0.22"
      />
      <path d="M22 18H42L32 30L22 18Z" fill="#84A98C" />
      <path d="M22 46H42L35 37.5H29L22 46Z" fill="#F4F4F5" />
      <ellipse
        cx="32"
        cy="32"
        rx="16"
        ry="5.5"
        transform="rotate(-22 32 32)"
        stroke="#A7D7B5"
        strokeWidth="2.5"
      />
    </svg>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-900 bg-[#0b0d0c]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <FocusFlowLogo className="h-9 w-9" />
          <span className="text-sm font-bold tracking-[0.18em] text-white">
            FOCUS FLOW
          </span>
        </Link>

        <nav className="flex items-center gap-6 text-sm text-zinc-400">
          <a
            href="/#features"
            className="hidden transition hover:text-white sm:inline"
          >
            Features
          </a>
          <a
            href="/#pro"
            className="hidden transition hover:text-white sm:inline"
          >
            Pro
          </a>
          <Link to="/support" className="transition hover:text-white">
            Support
          </Link>
          <Link to="/privacy" className="transition hover:text-white">
            Privacy
          </Link>
        </nav>
      </div>
    </header>
  );
}

function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main>
      <section className="relative mx-auto max-w-6xl overflow-hidden px-6 pb-20 pt-14 md:pt-20">
        <div className="pointer-events-none absolute right-0 top-10 -z-10 h-[380px] w-[380px] rounded-full bg-[#84a98c]/15 blur-[110px]" />
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full border border-[#84a98c]/30 bg-[#84a98c]/10 px-3.5 py-1 text-xs font-medium text-[#84a98c]">
              Offline Pomodoro & Ambient Sound Timer
            </span>

            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Minimalist focus timer built for calm, deep work.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
              <strong className="font-medium text-zinc-200">Focus Flow</strong>{" "}
              keeps your sessions structured without accounts, subscriptions, or
              clutter. Pair Pomodoro intervals with 8 ambient soundscapes and
              track your progress locally on Android.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                // href="https://play.google.com/store/apps/details?id=com.focusflow.pomodoro"
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                <Smartphone className="h-4 w-4" />
                Get it on Google Play
              </a>

              <Link
                to="/privacy"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-5 py-3 text-sm font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
              >
                <ShieldCheck className="h-4 w-4 text-[#84a98c]" />
                Privacy Policy
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto flex max-w-[540px] items-center justify-center py-4">
              <div className="-mr-10 hidden translate-y-4 -rotate-6 transition duration-300 hover:-translate-y-1 hover:-rotate-3 sm:block sm:w-[200px] md:w-[215px]">
                <img src="./2.png" alt="Focus Flow Statistics Screen" />
              </div>

              <div className="relative z-10 w-full max-w-[260px] transition duration-300 hover:-translate-y-1 sm:max-w-[245px] md:max-w-[260px]">
                <img src="./1.png" alt="Focus Flow Pomodoro Timer Screen" />
              </div>

              <div className="-ml-10 hidden translate-y-4 rotate-6 transition duration-300 hover:-translate-y-1 hover:rotate-3 sm:block sm:w-[200px] md:w-[215px]">
                <img src="./3.png" alt="Focus Flow Timer Settings Screen" />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:hidden">
              <img
                src="./2.png"
                alt="Focus Flow Statistics Screen"
                className="h-auto w-full rounded-2xl border border-zinc-800 bg-[#111312] object-contain shadow-lg"
              />
              <img
                src="./3.png"
                alt="Focus Flow Timer Settings Screen"
                className="h-auto w-full rounded-2xl border border-zinc-800 bg-[#111312] object-contain shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="border-t border-zinc-900 bg-zinc-950/50 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Everything you need to stay in flow
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Simple controls, offline reliability, and local focus stats.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-zinc-800/80 bg-[#111312] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#84a98c]/15 text-[#84a98c]">
                <Volume2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                8 Ambient Sounds
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Focus alongside {AMBIENT_SOUNDS.join(", ")}.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800/80 bg-[#111312] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#84a98c]/15 text-[#84a98c]">
                <WifiOff className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                Offline-First & Private
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                No sign-up or external tracking. All timer settings and session
                history stay on your device.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800/80 bg-[#111312] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#84a98c]/15 text-[#84a98c]">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                Local Statistics
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                View completed sessions, focus minutes, daily streaks, and your
                last 7 days of activity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="pro" className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl border border-[#84a98c]/30 bg-[#111412] p-8 sm:p-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#84a98c]">
                <Crown className="h-4 w-4" />
                <span>Focus Flow Pro</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Pay once. No subscriptions.
              </h2>
              <p className="mt-2 max-w-xl text-sm text-zinc-400">
                Unlock all 8 ambient sounds and enjoy an ad-free focus
                experience with a single one-time purchase.
              </p>

              <ul className="mt-5 grid gap-2.5 text-sm text-zinc-300 sm:grid-cols-2">
                {[
                  "All 8 ambient sounds unlocked",
                  "Ad-free experience",
                  "One-time Google Play purchase",
                  "Works offline on your device",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#84a98c]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0 rounded-2xl border border-zinc-800 bg-[#0b0d0c] px-8 py-6 text-center">
              <div className="text-xs uppercase tracking-wider text-zinc-400">
                One-Time Unlock
              </div>
              <div className="mt-1 font-mono text-3xl font-bold text-white">
                $2.99
              </div>
              <div className="mt-1 text-xs text-[#84a98c]">
                Ad-free & all sounds
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-900 py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center text-2xl font-bold text-white">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#111312]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-white"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform ${
                        isOpen ? "rotate-180 text-[#84a98c]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-zinc-900 px-5 py-4 text-sm leading-relaxed text-zinc-400">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Focus Flow
      </Link>

      <article className="rounded-2xl border border-zinc-800/90 bg-[#111312] p-8 sm:p-10">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Privacy Policy for Focus Flow
        </h1>
        <p className="mt-2 text-sm text-[#84a98c]">
          Last updated: November 30, 2026
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-300">
          <p>
            Focus Flow ("we", "our", or "us") respects your privacy. This
            Privacy Policy explains how the <strong>Focus Flow</strong> mobile
            application (
            <code className="rounded bg-zinc-900 px-1.5 py-0.5 text-zinc-200">
              com.focusflow.pomodoro
            </code>
            ) handles information when you use our app.
          </p>

          <section>
            <h2 className="text-base font-semibold text-white">
              1. Offline-First & Local Data Storage
            </h2>
            <p className="mt-2">
              Focus Flow is designed to work offline. Your timer settings (such
              as focus, short break, and long break durations), ambient sound
              preferences, and focus session statistics are stored locally on
              your device. We do not require account registration or store your
              focus sessions on external servers operated by us.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-white">
              2. Information We Collect
            </h2>
            <p className="mt-2">
              We do not directly collect personally identifiable information
              (such as your name, physical address, or contacts) through Focus
              Flow's core timer functionality.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-white">
              3. In-App Purchases & Third-Party Services
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong>Google Play Billing / In-App Purchases:</strong> If you
                choose to upgrade to <strong>Focus Flow Pro</strong> (a one-time
                purchase), payment processing is handled directly by Google
                Play. We do not receive or store your payment card details.
              </li>
              <li>
                <strong>Advertising & Platform Services:</strong> In the free
                version of the app, third-party ad networks (such as Google
                AdMob) and Google Play Services may collect device identifiers
                or technical diagnostics to deliver ads and ensure app stability
                in accordance with{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#84a98c] underline"
                >
                  Google's Privacy Policy
                </a>
                . Upgrading to Focus Flow Pro removes advertisements.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-semibold text-white">
              4. Data Retention and Security
            </h2>
            <p className="mt-2">
              Because timer settings and session statistics are stored locally
              on your device, clearing app storage or uninstalling Focus Flow
              removes locally stored app data from that device.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-white">
              5. Children's Privacy
            </h2>
            <p className="mt-2">
              Focus Flow is not directed to children under the age of 13 without
              parental consent, and we do not knowingly collect personal
              information from children.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-white">
              6. Changes to This Privacy Policy
            </h2>
            <p className="mt-2">
              We may update this Privacy Policy from time to time. Any updates
              will be posted on this page with a revised "Last updated" date.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-white">
              7. Contact Us
            </h2>
            <p className="mt-2">
              If you have any questions about this Privacy Policy, please
              contact us at:{" "}
              <a
                href="mailto:sterilwilly@gmail.com"
                className="text-[#84a98c] underline"
              >
                sterilwilly@gmail.com
              </a>
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}

function SupportPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Focus Flow
      </Link>

      <div className="rounded-2xl border border-zinc-800/90 bg-[#111312] p-8 sm:p-10">
        <h1 className="text-2xl font-bold text-white">Support & Feedback</h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Need help with <strong>Focus Flow Pro</strong> or have feedback about
          the app? Send an email directly to the developer.
        </p>

        <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-950/70 p-5">
          <div className="text-xs uppercase tracking-wider text-zinc-500">
            Contact Email
          </div>
          <a
            href="mailto:sterilwilly@gmail.com?subject=Focus%20Flow%20Support"
            className="mt-2 inline-flex items-center gap-2 text-base font-medium text-[#84a98c] hover:underline"
          >
            <Mail className="h-4 w-4" />
            sterilwilly@gmail.com
          </a>
        </div>
      </div>
    </main>
  );
}

function Footer() {
  return (
    <footer className="border-t border-zinc-900 py-8 text-xs text-zinc-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <FocusFlowLogo className="h-6 w-6" />
          <span>
            © 2026 Focus Flow (com.focusflow.pomodoro). All rights reserved.
          </span>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/" className="hover:text-zinc-300">
            Home
          </Link>
          <Link to="/support" className="hover:text-zinc-300">
            Support
          </Link>
          <Link to="/privacy" className="hover:text-zinc-300">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col justify-between bg-[#0b0d0c] text-zinc-100">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/support" element={<SupportPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
