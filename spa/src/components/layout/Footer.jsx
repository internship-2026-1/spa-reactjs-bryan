/** Pie de página con identidad de marca y enlaces legales / soporte. */
export function Footer() {
  return (
    <footer
      role="contentinfo"
      className="border-t border-gray-200 bg-white px-6 py-10"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-8 md:flex-row md:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-widest text-gray-900">
            TECHSPEC
          </p>
          <p className="mt-2 text-xs uppercase tracking-wider text-gray-500">
            © {new Date().getFullYear()} TECHSPEC. ENGINEERED FOR PERFORMANCE.
          </p>
        </div>

        <div className="flex gap-12">
          <div>
            <p className="text-sm font-semibold text-gray-900">Legal</p>
            <ul className="mt-2 space-y-1 text-xs uppercase tracking-wider text-gray-500">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">Soporte</p>
            <ul className="mt-2 space-y-1 text-xs uppercase tracking-wider text-gray-500">
              <li>Technical Specs</li>
              <li>Support</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
