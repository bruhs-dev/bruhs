import { useState } from "react";
import { covered, label, puzzle, streak, type Days } from "../game/roll.ts";
import { ALL } from "../game/schedule.ts";
import { locationName, type Inks } from "../world/hotel.ts";
import { Picture } from "./Picture.tsx";

interface Props {
  inks: Inks;
  today: number;
  days: Days;
  open: (day: number) => void;
}
export function Album({ inks, today, days, open }: Props) {
  const [page, setPage] = useState(0);
  const end = today - page * 9;
  const portraits = Object.keys(days)
    .map(Number)
    .filter((d) => d <= today && covered(puzzle(d), days[d]!.shots) === ALL);
  return (
    <>
      <p>
        {portraits.length} {portraits.length === 1 ? "portrait" : "portraits"} saved. {streak(days, today)} day
        streak.
      </p>
      <p>Play past days to fill your album. Only today counts toward your streak.</p>
      <div className="grid-three">
        {Array.from({ length: Math.min(9, end) }, (_, i) => {
          const day = end - i;
          const won = portraits.includes(day);
          return (
            <button
              className="album-day"
              key={day}
              onClick={() => open(day)}
              aria-label={label(day) + ", " + locationName(day) + (won ? ", view portrait" : ", play")}
            >
              <Picture inks={inks} day={day} moment={0} mask={won ? ALL : 0} />
              <strong>{day === today ? "Today" : "#" + day}</strong>
              <span>{won ? "Portrait" : days[day]?.shots.length ? "Resume" : "Play"}</span>
            </button>
          );
        })}
      </div>
      {today > 9 && (
        <div className="row">
          <button disabled={end <= 9} onClick={() => setPage(page + 1)}>
            Older
          </button>
          <button disabled={!page} onClick={() => setPage(page - 1)}>
            Newer
          </button>
        </div>
      )}
    </>
  );
}
