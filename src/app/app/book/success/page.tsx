import { Button } from "@/components/ui/Button";
import { GhostButton } from "@/components/ui/GhostButton";

export default function BookingSuccessPage() {
  return (
    <main className="pt-16 px-5 text-center">
      {/* Success icon */}
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gold/10">
        <svg
          className="w-10 h-10 text-gold"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>

      <h1 className="font-display text-3xl font-semibold text-cream mb-2">
        Booking confirmed
      </h1>
      <p className="text-sm text-dim max-w-sm mx-auto mb-8">
        Your call has been booked. You&apos;ll receive a confirmation with the
        details. The creator will be notified.
      </p>

      {/* Info cards */}
      <div className="space-y-3 mb-10 max-w-sm mx-auto">
        <div className="flex items-center gap-3 rounded-[14px] border border-line-soft bg-surf/60 p-4 text-left">
          <svg className="w-5 h-5 text-gold flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
          </svg>
          <div>
            <p className="text-xs text-dim">Added to your Calls</p>
            <p className="text-xs text-dim-2">
              Find it in the Calls tab when it&apos;s time to join.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-[14px] border border-line-soft bg-surf/60 p-4 text-left">
          <svg className="w-5 h-5 text-gold flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
          <div>
            <p className="text-xs text-dim">Refund protection active</p>
            <p className="text-xs text-dim-2">
              Full refund if the creator cancels or no-shows.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 max-w-sm mx-auto">
        <Button href="/app/calls" size="lg" className="w-full">
          View My Calls
        </Button>
        <GhostButton href="/app/explore" size="lg" className="w-full">
          Explore More Creators
        </GhostButton>
      </div>
    </main>
  );
}
