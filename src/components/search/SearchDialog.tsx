import { Button } from "@ui/button";
import { SearchIcon } from "@ui/animated/search";
// import { Dialog, DialogTrigger, DialogContent } from "@ui/dialog";
// import { SearchCommandBox } from "./SearchCommandBox";
// import SearchComponent from "astro-pagefind/components/Search";

// export function SearchDialog() {
//   return (
//     <Dialog>
//       <DialogTrigger asChild>
//         <Button
//           variant="ghost"
//           size="icon"
//           className="rounded-lg bg-neutral-950 border border-white/15 hover:bg-neutral-900"
//           aria-label="Search"
//         >
//           <SearchIcon size={18} />
//         </Button>
//       </DialogTrigger>
//       <DialogContent className="sm:max-w-lg p-0">
//         <SearchCommandBox />
//         {/* <SearchComponent id="search" uiOptions={{ showImages: false }} /> */}
//       </DialogContent>
//     </Dialog>
//   );
// }

export function SearchDialog() {
  return (
    <Button
      asChild
      variant="ghost"
      size="icon"
      className="size-10 shrink-0 rounded-lg border border-white/15 bg-neutral-950 hover:bg-neutral-900"
      aria-label="Search"
    >
      <a href="/search">
        <SearchIcon size={18} />
      </a>
    </Button>
  );
}
