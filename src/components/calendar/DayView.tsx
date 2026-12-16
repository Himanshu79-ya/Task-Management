type DayViewProps = {
  currentDate: Date;
  selectedDate: Date;
};

export default function DayView({
  //currentDate,
  selectedDate
}: DayViewProps) {

  const dayLabel = selectedDate.toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    }
  );

  const hours = Array.from(
    { length: 13 },
    (_, i) => i + 8
  );

  const formatHour = (hour: number) => {
    const suffix = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:00 ${suffix}`;
  };

  return (
    <div className="w-full h-full min-h-0 flex flex-col p-3 overflow-hidden">

      {/* Date heading */}
      <div className="w-fit shrink-0 mb-3 border border-gray-200/60 rounded-lg px-3 py-2 bg-gray-50/30">
        <h2 className="text-lg font-semibold">
          {dayLabel}
        </h2>
      </div>

      {/* Day content */}
      <div className="flex-1 min-h-0 overflow-y-auto">

        {/* All day section */}
        <div className="mb-4 border border-border rounded-xl p-3">

          <h3 className="text-sm font-semibold mb-3">
            All day
          </h3>

          <button
            className="w-full text-left rounded-lg border border-dashed border-gray-300 p-3 text-sm text-muted-foreground hover:bg-muted/50 transition-colors"
          >
            + Add note or task
          </button>

        </div>

        {/* Timeline */}
        <div className="border border-border rounded-xl overflow-hidden">

          <div className="p-3 border-b border-border">
            <h3 className="text-sm font-semibold">
              Schedule
            </h3>
          </div>

          {hours.map(hour => (
            <div
              key={hour}
              className="flex min-h-[65px] border-b border-border last:border-b-0"
            >

              {/* Time */}
              <div className="w-24 shrink-0 p-3 text-xs text-muted-foreground border-r border-border">
                {formatHour(hour)}
              </div>

              {/* Add entry area */}
              <button
                className="flex-1 text-left px-3 text-xs text-muted-foreground hover:bg-muted/50 transition-colors"
              >
                + Add note or task
              </button>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}