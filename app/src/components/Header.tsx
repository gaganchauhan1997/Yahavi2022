import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, Menu, X, Heart, User, ChevronDown, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { categories } from "@/data/products";
import { isAuthenticated, logout } from "@/lib/auth";
import InstallButton from "@/components/InstallButton";
import MobileSidebar from "@/components/MobileSidebar";
import SearchAutocomplete from "@/components/SearchAutocomplete";
import VerifiedBadge from "@/components/VerifiedBadge";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import "./Header.css";

const primaryLinks = [
  { to: "/shop", label: "Shop" },
  { to: "/courses", label: "Courses" },
  { to: "/roadmaps", label: "Roadmaps" },
  { to: "/hacked-news", label: "News" },
];
const utilityLinks = [
  { to: "/testimonials", label: "Reviews" },
  { to: "/sponsor", label: "Sponsor" },
  { to: "/about", label: "About" },
];

export default function Header() {
  const { state, dispatch, cartCount } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const submitSearch = (q: string) => {
    dispatch({ type: "SET_SEARCH", query: q });
    navigate("/shop");
    setIsSearchOpen(false);
  };

  return (
    <>
      <header className={`hk-header${isScrolled ? " hk-header--scrolled" : ""}`}>
        <div className="hk-header__inner">
          <div className="hk-header__utility">
            <span className="hk-header__tagline"><span aria-hidden="true" />Built for curious minds.</span>
            <nav aria-label="Company" className="hk-header__company">
              {utilityLinks.map(({ to, label }) => <Link key={to} to={to}>{label}</Link>)}
              <VerifiedBadge variant="header" />
            </nav>
          </div>
          <div className="hk-header__bar">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="hk-header__icon hk-header__mobile-menu" aria-label="Toggle menu" aria-expanded={isMobileMenuOpen}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
            <Link to="/" onClick={closeMobileMenu} aria-label="HackKnow home" className="hk-header__brand">
              <span className="hk-header__monogram" aria-hidden="true">H</span>
              <span className="hk-header__wordmark">HACKKNOW<span>DIGITAL MARKETPLACE</span></span>
            </Link>
            <nav className="hk-header__nav" aria-label="Main navigation">
              {primaryLinks.map(({ to, label }) => (
                <NavLink key={to} to={to} className={({ isActive }) => `hk-header__nav-link${isActive ? " is-active" : ""}`}>
                  <span className="hk-header__active-dot" aria-hidden="true" />{label}
                </NavLink>
              ))}
              <DropdownMenu>
                <DropdownMenuTrigger className="hk-header__nav-link">More <ChevronDown size={16} /></DropdownMenuTrigger>
                <DropdownMenuContent align="end" sideOffset={16} className="hk-header__dropdown">
                  <DropdownMenuItem onSelect={() => dispatch({ type: "TOGGLE_SIDEBAR" })}>Browse categories</DropdownMenuItem>
                  <DropdownMenuItem asChild><Link to="/free-excel-templates">Free Excel templates</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link to="/blog">Blog & tutorials</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link to="/support">Help & support</Link></DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>
            <div className="hk-header__actions">
              <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="hk-header__icon" aria-label="Search" aria-expanded={isSearchOpen} aria-controls="header-search">
                {isSearchOpen ? <X /> : <Search />}
              </button>
              <Link to="/account/wishlist" aria-label="Wishlist" onClick={closeMobileMenu} className="hk-header__icon hk-header__desktop-action">
                <Heart />
                {state.wishlist.length > 0 && <span className="hk-header__count">{state.wishlist.length}</span>}
              </Link>
              <Link to="/account" aria-label="My account" onClick={closeMobileMenu} className="hk-header__icon hk-header__desktop-action"><User /></Link>
              <div className="hk-header__install"><InstallButton /></div>
              <button onClick={() => dispatch({ type: "TOGGLE_CART" })} className="hk-header__icon" aria-label="Open cart">
                <ShoppingCart />
                {cartCount > 0 && <span className="hk-header__count">{cartCount}</span>}
              </button>
            </div>
          </div>
          <Link to="/mis-templates" className="hk-header__offer"><span>MIS</span><span aria-hidden="true">/</span> UP TO 90% OFF <ArrowRight size={18} /></Link>
          {isSearchOpen && (
            <div id="header-search" className="hk-header__search">
              <SearchAutocomplete query={searchQuery} onQueryChange={setSearchQuery} onSubmit={submitSearch} onPickResult={() => setIsSearchOpen(false)} autoFocus />
            </div>
          )}
        </div>
      </header>
      {/* Existing pages reserve 64/72px for navigation; reserve the additional header height here. */}
      <div className="hk-header__offset" aria-hidden="true" />
      {isMobileMenuOpen && <MobileSidebar onClose={closeMobileMenu} shopCategories={categories} onSignOut={() => { logout(); closeMobileMenu(); navigate('/'); }} isAuthed={isAuthenticated()} />}
    </>
  );
}
