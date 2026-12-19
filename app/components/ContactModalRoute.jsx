"use client"

import { useRouter } from 'next/navigation';
import ContactModal from './ContactModal';

export default function ContactModalRoute({ lang }) {
  const router = useRouter();

  const handleClose = () => {
    router.replace(`/${lang}`, { scroll: false });
  };

  return (
    <ContactModal
      isOpen={true}
      onClose={handleClose}
      lang={lang}
    />
  );
}
