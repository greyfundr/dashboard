'use client';

import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
const links = [
  { 
    
    name: 'Main', 
    href: '/dashboard', 
    icon: HomeIcon 
  },
  {
    name: 'Users',
    href: '/dashboard/users',
    icon: DocumentDuplicateIcon,
  },
   {
    name: 'Campaigns',
    href: '/dashboard/campaigns',
    icon: DocumentDuplicateIcon,
  },
  {
    name: 'Events',
    href: '/dashboard/events',
    icon: DocumentDuplicateIcon,
  },
  {
    name: 'Business',
    href: '/dashboard/business',
    icon: DocumentDuplicateIcon,
  },

   {
    name: 'Invoice',
    href: '/dashboard/invoices',
    icon: DocumentDuplicateIcon,
  },
  
   {
    name: 'Transactions',
    href: '/dashboard/transactions',
    icon: DocumentDuplicateIcon,
  },
  { 
    name: 'Settings', 
    href: '/dashboard/settings',
    icon: UserGroupIcon 
  },
];

export default function NavLinks() {
  const pathname = usePathname();
  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              'flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-gray-400 hover:text-gray-600 md:flex-none md:justify-start md:p-2 md:px-3',
              {
                'bg-grey-100 text-orange-600': pathname === link.href,
              },
            )}
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}
