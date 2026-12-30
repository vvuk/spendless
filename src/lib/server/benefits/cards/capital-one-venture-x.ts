import type { CardDef } from '../types';
import { TRAVEL_BOOKING, CENTS } from './common';

/**
 * Capital One Venture X ($395 fee). Terms checked Nov 2026 against Capital One and creditcardchurning.net /
 * US Credit Card Guide / MaxWorth. The Feb 2026 change (authorized users pay $125 for lounge access) has no
 * statement-credit side, so it isn't modelled.
 *
 * Capital One Travel bookings post as "COT*FLT" / "COT*HTL". The travel credit is taken off the price at checkout,
 * so it never appears as its own line; "CREDIT-TRAVEL REWARD" lines are miles redeemed with Purchase Eraser.
 */
const C1_TRAVEL = ['cot\\*', 'capital one travel'];

export const capitalOneVentureX: CardDef = {
	id: 'capital-one-venture-x',
	name: 'Capital One Venture X',
	issuer: 'Capital One',
	annualFeeCents: CENTS(395),
	// Purchase Eraser and the travel portal both pay 1¢ a mile; transfer partners can do better.
	pointValueCents: 1,
	pointsName: 'Venture miles',
	detect: {
		// No institution: CSV-imported accounts don't have one, and the name is specific enough.
		accountName: 'venture ?x',
		annualFee: { merchant: ['capital one member fee'], minCents: CENTS(395), maxCents: CENTS(395) }
	},
	baseMultiplier: 2,
	earn: [
		{ label: 'Hotels and rental cars via Capital One Travel', multiplier: 10, match: { merchant: ['cot\\*(htl|car)', 'capital one travel.*(hotel|car)'] } },
		{ label: 'Flights and vacation rentals via Capital One Travel', multiplier: 5, match: { merchant: C1_TRAVEL } },
		{ label: 'Capital One Entertainment', multiplier: 5, match: { merchant: ['capital one entertainment'] } }
	],
	benefits: [
		{
			id: 'travel',
			name: 'Capital One Travel credit',
			amountCents: CENTS(300),
			period: 'cardmember_year',
			channel: { how: 'Book a flight, hotel or rental car through Capital One Travel; the credit comes off the price at checkout.', opportunity: TRAVEL_BOOKING },
			eligible: { merchant: C1_TRAVEL },
			redemption: { type: 'in_app' },
			enrollment: { required: false, how: 'Automatic at Capital One Travel checkout.' },
			notes: 'A booking the credit covers in full leaves no charge on the statement, so that year can show as unused.'
		},
		{
			id: 'global-entry',
			name: 'Global Entry / TSA PreCheck',
			amountCents: CENTS(120),
			period: 'four_years',
			fourYearsFrom: 'credit',
			eligible: { merchant: ['global entry', 'tsa ?pre', 'uscbp', 'cbp\\b', 'idemia', 'telos'], not: { merchant: ['nexus'] } },
			redemption: { type: 'statement_credit', credit: { merchant: ['(global entry|tsa).*(credit|crdt)', 'credit.*(global entry|tsa)'] } },
			enrollment: { required: false, how: 'Automatic when you pay the application fee with the card.' },
			notes: 'One credit per account every four years; a second application (an authorized user\'s, a renewal) inside that window is not credited. NEXUS isn\'t covered.'
		}
	],
	perks: [
		{
			name: 'Capital One Lounges and Priority Pass',
			kind: 'lounge',
			details: 'Guests pay ($45 per adult at Capital One Lounges, $35 at Priority Pass); children under 2 are free.',
			from: '2026-02-01'
		},
		{
			name: 'Capital One Lounges and Priority Pass',
			kind: 'lounge',
			who: 'authorized_users',
			cost: { cents: CENTS(125), per: 'per user per year' },
			details: 'Adding an authorized user is free, but lounge access is an opt-in fee for up to four users. It renews automatically.',
			from: '2026-02-01'
		},
		{ name: 'Free guests at Capital One Lounges', kind: 'lounge', who: 'everyone', spendCents: CENTS(75_000), details: 'Authorized users only if they pay the lounge fee.', from: '2026-02-01' },
		{ name: 'Lounge access, guests included', kind: 'lounge', who: 'everyone', until: '2026-01-31' },
		{ name: 'Hertz President\'s Circle', kind: 'status', details: 'Enroll through the Capital One site or app.' },
		{ name: '10,000 anniversary miles', kind: 'other', details: 'Posted each card anniversary.' },
		{ name: 'Rental car collision coverage (primary)', kind: 'insurance', who: 'everyone', details: 'Decline the rental company\'s waiver and pay with the card.' },
		{ name: 'Trip delay', kind: 'insurance', who: 'everyone', details: 'Up to $500 per ticket after a 6-hour or overnight delay.' },
		{ name: 'Trip cancellation and interruption', kind: 'insurance', who: 'everyone' },
		{ name: 'Cell phone protection', kind: 'insurance', details: 'Up to $800 a claim, $50 deductible, when the monthly phone bill is paid with the card.' },
		{ name: 'Transfer to airline and hotel partners', kind: 'travel' },
		{ name: 'No foreign transaction fees', kind: 'other', who: 'everyone' }
	]
};
