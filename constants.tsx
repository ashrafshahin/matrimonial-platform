
import React from 'react';
import { FiShield, FiStar, FiHeart, FiUsers, FiMessageSquare } from 'react-icons/fi';
import { FaCrown } from 'react-icons/fa';

export const COLORS = {
  black: '#0a0a0a',
  gold: '#d4af37',
  goldLight: '#f9e29c',
  goldDark: '#b8860b',
  white: '#ffffff',
  gray: '#1a1a1a'
};

export const PRICING_TIERS = [
  {
    name: 'Free',
    price: '$0',
    duration: '90 Days Trial',
    description: 'Basic matching with limited visibility.',
    features: ['Basic Profile Creation', 'Browse Public Profiles', 'System Notifications', 'Personal ID Verification'],
    buttonText: 'Join Free',
    tier: 'FREE'
  },
  {
    name: 'Premium',
    price: '$10',
    originalPrice: '$50',
    duration: 'per Year',
    description: 'The standard for serious searchers.',
    features: ['80% Discount Applied', 'Full Profile Access', 'Direct Live Chat', 'Contact Matches', 'Advanced Filters'],
    buttonText: 'Go Premium',
    tier: 'PREMIUM',
    highlight: true
  },
  {
    name: 'VIP',
    price: 'Custom',
    duration: 'Full Concierge',
    description: 'Exclusive handling of confidential bio-data.',
    features: ['Confidential Profiling', 'Personal Matchmaker', 'Hand-picked VIP Leads', 'Offline Verification', 'Priority Support'],
    buttonText: 'Apply for VIP',
    tier: 'VIP'
  }
];

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Success Stories', path: '/stories' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' }
];
