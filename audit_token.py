import os
from eth_account import Account
from x402.clients.requests import x402_requests

pk = os.environ.get('PRIVATE_KEY')
if not pk:
    raise SystemExit('Set PRIVATE_KEY with Base USDC')

session = x402_requests(Account.from_key(pk))
resp = session.get('https://desktop-54ie2pp.tail606e17.ts.net/v1/base/token-audit', params={'address': '0x4200000000000000000000000000000000000006'})
print(resp.status_code, resp.json())