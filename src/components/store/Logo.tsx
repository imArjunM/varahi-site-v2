import Link from "next/link";

/** Text-only wordmark: "Varahi" in maroon, "Flowers" in leaf green, as on the shop banner. */
export function Logo({ name = "Varahi Flowers", size = "md" }: { name?: string; size?: "md" | "lg" }) {
  const [first, ...rest] = name.split(" ");
  const text = size === "lg" ? "text-[34px] sm:text-[40px]" : "text-[26px] sm:text-[30px]";
  return (
    <Link href="/" className="group flex items-baseline" aria-label={`${name} home`}>
      <span className={`font-display font-bold leading-none tracking-[-0.01em] ${text}`}>
        <span className="text-maroon">{first}</span>
        {rest.length > 0 && <span className="text-leaf"> {rest.join(" ")}</span>}
      </span>
    </Link>
  );
}
