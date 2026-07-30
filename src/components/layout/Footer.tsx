// --- components/layout/Footer.tsx ---
export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="text-center py-10 section border-t border-primary-light">
      <div className="container mx-auto px-6">
        <div className="flex justify-center space-x-6 mb-6">
          <a 
            href="https://www.linkedin.com/in/patel-kartikey" 
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label="Kartikey Patel on LinkedIn"
            className="text-muted-foreground hover:text-accent transition-colors duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} Kartikey Patel. All rights reserved.
        </p>
        <p className="text-xs text-muted mt-1">
          Designed & Built by Kartikey Patel.
        </p>
      </div>
    </footer>
  );
}