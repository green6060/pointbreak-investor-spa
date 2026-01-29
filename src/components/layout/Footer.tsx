export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center text-xs text-muted-foreground">
          <p>
            &copy; {currentYear} PointBreak App Inc., a Delaware corporation
            &middot; All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
