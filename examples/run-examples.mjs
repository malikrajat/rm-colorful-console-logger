/**
 * Runnable tour of the rm-colorful-console-logger API.
 *
 *   pnpm build && pnpm examples
 *
 * Every section below mirrors one of the markdown examples in this folder.
 * Output is styled in a browser console; Node prints the same text without colour.
 */
import {
  Log,
  configureLogger,
  customLog,
  debug,
  error,
  getLoggerConfig,
  info,
  resetLoggerConfig,
  styledLog,
  success,
  trace,
  warn,
} from '../dist/index.js';

const heading = (title) =>
  console.log(`\n── ${title} ${'─'.repeat(Math.max(0, 46 - title.length))}`);

heading('01 · basic usage');
success('Build finished');
error('Build failed');
warn('Cache is stale');
info('Server listening on :3000');
debug('payload size: 42');
trace('entered handleRequest');

heading('02 · extra values (remember: argument #2 is the colour)');
success('user', undefined, 42, 'admin');
info('request', 'teal', 'GET', '/health', 200);

heading('03 · custom colours');
success('lime success', 'lime');
error('crimson error', '#dc2626');

heading('04 · configured colours and level filtering');
configureLogger({
  colors: { success: 'lime', warn: 'gold' },
  levels: { trace: false },
});
success('coloured by configuration');
warn('also coloured by configuration');
trace('this line is silenced');
console.log('trace disabled:', getLoggerConfig().levels.trace === false);

heading('05 · prefix and timestamp');
configureLogger({ prefix: 'demo', showTimestamp: true });
info('configured metadata');

heading('06 · caller info (development only)');
configureLogger({ showCallerInfo: true });
debug('this line carries file:line when the stack is available');
configureLogger({ showCallerInfo: false });

heading('07 · styled log');
styledLog('Deployed', {
  color: 'white',
  background: 'rebeccapurple',
  fontSize: '16px',
  extra: 'padding: 2px 6px',
});

heading('08 · custom css');
customLog('Urgent', 'color: #fff; background: #b91c1c; padding: 2px 6px; font-weight: bold;');

heading('09 · configuration lifecycle');
resetLoggerConfig();
console.log('defaults restored:', JSON.stringify(getLoggerConfig()));

heading('10 · failure handling');
try {
  throw new Error('upstream timeout');
} catch (cause) {
  error('fetch.failed', undefined, cause instanceof Error ? cause.message : cause);
}

heading('11 · sync and async');
info('before await');
await Promise.resolve();
info('after await');

heading('12 · class API (deprecated but supported)');
Log.success('class API still works');
Log.configure({ prefix: 'legacy' });
Log.info('configured through the class');
Log.resetConfig();

heading('16 · production guard');
configureLogger({ enabled: process.env.NODE_ENV === 'production' ? false : true });
console.log('logging enabled:', getLoggerConfig().enabled);

heading('17 · performance guard for expensive messages');
if (getLoggerConfig().enabled) {
  debug('expensive payload', undefined, JSON.stringify({ items: 1200 }));
}

resetLoggerConfig();
console.log('\nDone. See examples/*.md for the documented version of each section.');
