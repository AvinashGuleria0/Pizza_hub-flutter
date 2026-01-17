const logToTerminal = async (type: 'log' | 'warn' | 'error', message: string, data?: any) => {
  // Still log to browser console
  console.original[type](message, data);

  // Send to Vite terminal via our custom middleware
  try {
    fetch('/__log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, message, data }),
    }).catch(() => {}); // Ignore fails if server is down
  } catch (e) {}
};

// Hook into global console
if (!(window as any).console.original) {
  const original = {
    log: console.log.bind(console),
    warn: console.warn.bind(console),
    error: console.error.bind(console),
  };

  (window as any).console.original = original;

  console.log = (msg, ...args) => logToTerminal('log', msg, args.length ? args : undefined);
  console.warn = (msg, ...args) => logToTerminal('warn', msg, args.length ? args : undefined);
  console.error = (msg, ...args) => logToTerminal('error', msg, args.length ? args : undefined);
}

export const terminalLog = (msg: string, data?: any) => logToTerminal('log', msg, data);
