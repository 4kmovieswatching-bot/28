'use client';

// Global 404 only: the server cannot see the URL, so the page shell is drawn after load, in the language of the URL.
import { useEffect, useState } from 'react';

export default function ShellAfterLoad({ children }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready ? children : <div style={{ minHeight: '100vh' }} />;
}
