import Logo from "./logo";
import SearchBox from "./SearchBox";
import LoginButton from "./LoginButton";
import CartButton from "./CartButton";
// import DesktopNavigation from "./DesktopNavigation";

export default function DesktopHeader() {
  return (
    <header dir="rtl" className="hidden w-full bg-white lg:block">

      {/* Top Header */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-5">

        <Logo />

        <SearchBox />

        <div className="flex items-center gap-6">
          <LoginButton />
          <CartButton />
        </div>

      </div>

      {/* Navigation */}
      {/* <DesktopNavigation /> */}

    </header>
  );
}