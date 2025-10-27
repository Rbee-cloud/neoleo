import React from 'react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-navy text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold mb-4">LeoCytte</h3>
            <p className="text-gray-400 max-w-md leading-relaxed">
              Your dedicated partner in bridging the gap between pharmaceutical innovation and global patient access. We turn complex market challenges into strategic opportunities.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6 tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-300 hover:text-brand-orange transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6 tracking-wider uppercase">Connect</h4>
            <div className="flex space-x-4">
                <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-white transition"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
                <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-white transition"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.297 1.634 4.208 3.803 4.649-.625.17-1.284.26-1.96.26-.305 0-.6-.03- .89-.086.634 1.884 2.474 3.261 4.656 3.3-1.622 1.276-3.665 2.035-5.88 2.035-.382 0-.76-.022-1.13-.065 2.094 1.354 4.58 2.144 7.24 2.144 8.683 0 13.44-7.217 13.44-13.44 0-.204-.005-.407-.013-.61a9.618 9.618 0 002.323-2.41z"/></svg></a>
            </div>
            <h4 className="text-lg font-semibold mt-8 mb-4 tracking-wider uppercase">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-brand-orange transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-brand-orange transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} LeoCytte Consulting. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;