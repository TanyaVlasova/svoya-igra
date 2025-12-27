import localFont from 'next/font/local';
import cn from 'classnames';

import { PlayersProvider } from '@/context/players-context';
import './globals.css';

import type { FC, PropsWithChildren } from 'react';
import type { Metadata } from 'next';
import { GameProvider } from '@/context/game-context';

const fontTitle = localFont({
  src: '../fonts/Transforma-Medium.ttf',
  variable: '--font-title',
});

const fontMain = localFont({
  src: '../fonts/Dihjauti-Regular.otf',
  variable: '--font-main',
});

export const metadata: Metadata = {
  title: 'Своя игра',
};

const RootLayout: FC<PropsWithChildren> = ({ children }) => {
  return (
    <html lang="en">
      <body className={cn(fontTitle.variable, fontMain.variable)}>
        <PlayersProvider>
          <GameProvider>{children}</GameProvider>
        </PlayersProvider>
      </body>
    </html>
  );
};

export default RootLayout;
