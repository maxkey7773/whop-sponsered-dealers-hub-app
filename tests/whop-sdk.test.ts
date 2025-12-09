import { whopsdk } from '../lib/whop-sdk';

describe('whopsdk', () => {
  it('should be defined', () => {
    process.env.WHOP_API_KEY = 'dummy';
    process.env.NEXT_PUBLIC_WHOP_APP_ID = 'dummy';
    expect(whopsdk).toBeDefined();
  });
});
