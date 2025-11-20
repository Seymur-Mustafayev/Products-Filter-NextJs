import Header from '@/components/header';
import './globals.css';
import Footer from '@/components/footer';
import { Roboto } from 'next/font/google';
import Providers from './providers';
import FilterContextProvider from '@/contexts/filter-context';
import StoreContextProvider from '@/contexts/store';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export const metadata = {
  title: 'NextLevel Food',
  description: 'Delicious meals, shared by a food-loving community.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={roboto.className}>
      <body>
        <Providers>
          <StoreContextProvider>
            <FilterContextProvider>
              <Header />
              {children}
              <Footer />

            </FilterContextProvider>
          </StoreContextProvider>
        </Providers>
      </body>
    </html>
  );
}