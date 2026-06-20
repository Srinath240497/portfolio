import { profile } from "@/data/profile";
import { LocalTime } from "@/components/LocalTime";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800/60 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-zinc-500">
          &copy; {year}{" "}
          <span className="text-zinc-400">{profile.name}</span>. All rights
          reserved.
        </p>

        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <span>St Albans, UK</span>
          <span aria-hidden="true" className="text-zinc-700">
            ·
          </span>
          <LocalTime />
        </div>
      </div>
    </footer>
  );
}
