export function FriendAvatar({
  link,
  fallback,
  ...props
}: {
  link: string;
  fallback: string;
}) {
  return (
    <img
      src={link}
      alt="網站logo"
      className="size-16 shrink-0 overflow-hidden rounded-lg bg-zinc-200 object-cover sm:size-24 dark:bg-zinc-900"
      {...props}
    />
  );
}
