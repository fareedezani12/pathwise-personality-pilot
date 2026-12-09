import { cn } from "@/lib/utils";

const urls = import.meta.glob<string>("../assets/characters/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

export function characterUrl(code: string): string {
  return urls[`../assets/characters/${code.toLowerCase()}.svg`] ?? "";
}

/** One of the 16 PathIQ personality characters, loaded from src/assets/characters. */
export function Character({
  code,
  className,
  alt,
  float,
}: {
  code: string;
  className?: string;
  alt?: string;
  float?: boolean;
}) {
  return (
    <img
      src={characterUrl(code)}
      alt={alt ?? ""}
      aria-hidden={alt ? undefined : true}
      draggable={false}
      className={cn("select-none object-contain", float && "animate-float", className)}
    />
  );
}
