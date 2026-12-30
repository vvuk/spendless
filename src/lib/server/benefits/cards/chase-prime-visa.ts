import type { CardDef } from '../types';
import { DINING_CATEGORIES } from './common';

/**
 * Prime Visa from Chase. The 5% rate needs an active Prime membership; without one the card becomes the
 * Amazon Visa (3%). No annual fee and no credits, so it only matters for which card a purchase should go on.
 * Terms checked Nov 2026 against Chase's card page, CNBC Select, NerdWallet and Kiplinger.
 */
export const chasePrimeVisa: CardDef = {
	id: 'chase-prime-visa',
	name: 'Prime Visa',
	issuer: 'Chase',
	annualFeeCents: 0,
	pointValueCents: 1,
	pointsName: 'Amazon Rewards points',
	detect: {
		// Prime names only: "Amazon Visa" can also be the 3% card, so those accounts have to be mapped by hand.
		// No institution: CSV-imported accounts don't have one.
		accountName: '\\bprime\\b.*visa'
	},
	baseMultiplier: 1,
	earn: [
		{
			label: 'Amazon, Whole Foods and Chase Travel',
			multiplier: 5,
			match: {
				merchant: ['amazon', '\\bamzn', 'whole ?foods', 'wholefds', 'chase travel', '\\bcl \\*chase'],
				not: { merchant: ['amazon web services', '\\baws\\b'] }
			}
		},
		{
			label: 'Restaurants, gas and local transit',
			multiplier: 2,
			match: { category: [...DINING_CATEGORIES, 'Gas', 'Public Transit', 'Taxi & Ride Shares'], merchant: ['doordash', 'uber \\*?eats', 'grubhub'] }
		}
	],
	benefits: [],
	perks: [
		{ name: 'Rental car collision coverage (secondary)', kind: 'insurance', who: 'everyone', details: 'Pays after your own auto insurance.' },
		{ name: 'Lost luggage and baggage delay', kind: 'insurance', who: 'everyone' },
		{ name: 'Travel accident insurance', kind: 'insurance', who: 'everyone' },
		{ name: 'Purchase protection', kind: 'insurance', who: 'everyone', details: 'Damage or theft within 120 days, up to $500 a claim.' },
		{ name: 'Extended warranty', kind: 'insurance', who: 'everyone' },
		{ name: 'No foreign transaction fees', kind: 'other', who: 'everyone' }
	]
};
