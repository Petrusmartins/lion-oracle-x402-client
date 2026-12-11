import { wrapFetchWithPayment } from '@x402/fetch';
import { privateKeyToAccount } from 'viem/accounts';

const pk = process.env.PRIVATE_KEY;
if (!pk) { console.error('Set PRIVATE_KEY with Base USDC'); process.exit(1); }
const fetchWithPay = wrapFetchWithPayment(fetch, privateKeyToAccount(pk));
const BASE_URL = 'https://desktop-54ie2pp.tail606e17.ts.net';
const WETH = '0x4200000000000000000000000000000000000006';

async function run() {
  const pulse = await (await fetchWithPay(BASE_URL + '/v1/oracle/pulse')).json();
  console.log('PULSE:', pulse);
  const audit = await (await fetchWithPay(BASE_URL + '/v1/base/token-audit?address=' + WETH)).json();
  console.log('AUDIT:', audit);
}
run();