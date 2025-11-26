import Link from 'next/link';
import { getFooterPages } from '@/lib/cosmic';
import { Page } from '@/types';

export default async function Footer() {
  const pages = await getFooterPages();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">O</span>
              </div>
              <span className="text-2xl font-bold">Olio Mart</span>
            </div>
            <p className="text-gray-400">
              Premium edible oils for cooking and wellness. Quality you can trust.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Shop</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/products" className="text-gray-400 hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/collections" className="text-gray-400 hover:text-white transition-colors">
                  Collections
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Information</h3>
            <ul className="space-y-2">
              {pages && pages.length > 0 ? (
                pages.map((page: Page) => (
                  <li key={page.id}>
                    <Link
                      href={`/pages/${page.slug}`}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {page.metadata?.page_title || page.title}
                    </Link>
                  </li>
                ))
              ) : null}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>support@oliomart.com</li>
              <li>1-800-OLIO-MART</li>
              <li>Mon-Fri: 9am-6pm EST</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Olio Mart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}