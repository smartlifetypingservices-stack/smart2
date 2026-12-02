export interface ClientItem {
  id: string;
  name: string;
  category: string;
  logoUrl?: string;
  width?: number;
  height?: number;
  location: string;
  fillBox?: boolean;
}

export const CORPORATE_CLIENTS: ClientItem[] = [
  {
    id: 'client-1',
    name: 'Corporate Partner 1',
    category: 'Commercial & Trading',
    logoUrl: '/images/clients/partner-logo-01.jpg',
    width: 640,
    height: 640,
    location: 'Sharjah, UAE',
    fillBox: true
  },
  {
    id: 'client-2',
    name: 'Corporate Partner 2',
    category: 'Logistics & Contracting',
    logoUrl: '/images/clients/partner-logo-02.jpg',
    width: 640,
    height: 640,
    location: 'Sharjah, UAE',
    fillBox: true
  },
  {
    id: 'client-3',
    name: 'Corporate Partner 3',
    category: 'Technical & Engineering',
    logoUrl: '/images/clients/partner-logo-03.jpg',
    width: 640,
    height: 641,
    location: 'Sharjah, UAE',
    fillBox: true
  },
  {
    id: 'client-4',
    name: 'Corporate Partner 4',
    category: 'Automotive & Import/Export',
    logoUrl: '/images/clients/partner-logo-04.jpg',
    width: 554,
    height: 554,
    location: 'Sharjah, UAE',
    fillBox: true
  },
  {
    id: 'client-5',
    name: 'Corporate Partner 5',
    category: 'Retail & Hospitality',
    logoUrl: '/images/clients/partner-logo-05.jpg',
    width: 414,
    height: 401,
    location: 'Sharjah, UAE',
    fillBox: false
  },
  {
    id: 'client-6',
    name: 'Corporate Partner 6',
    category: 'Consultancy & Management',
    logoUrl: '/images/clients/partner-logo-06.jpg',
    width: 447,
    height: 447,
    location: 'Sharjah, UAE',
    fillBox: true
  },
  {
    id: 'client-7',
    name: 'Corporate Partner 7',
    category: 'Enterprise Solutions',
    logoUrl: '/images/clients/partner-logo-07.jpg',
    width: 321,
    height: 321,
    location: 'Sharjah, UAE',
    fillBox: false
  },
  {
    id: 'client-8',
    name: 'Corporate Partner 8',
    category: 'Facilities & Contracting',
    logoUrl: '/images/clients/partner-logo-08.jpg',
    width: 200,
    height: 200,
    location: 'Sharjah, UAE',
    fillBox: false
  },
  {
    id: 'client-9',
    name: 'Corporate Partner 9',
    category: 'Industrial & Commercial',
    logoUrl: '/images/clients/partner-logo-09.jpg',
    width: 717,
    height: 248,
    location: 'Sharjah, UAE',
    fillBox: false
  },
  {
    id: 'client-10',
    name: 'Corporate Partner 10',
    category: 'Business Services',
    logoUrl: '/images/clients/partner-logo-10.jpg',
    width: 553,
    height: 552,
    location: 'Sharjah, UAE',
    fillBox: true
  },
  {
    id: 'client-11',
    name: 'Corporate Partner 11',
    category: 'Trade & Logistics',
    logoUrl: '/images/clients/partner-logo-11.jpg',
    width: 640,
    height: 641,
    location: 'Sharjah, UAE',
    fillBox: true
  }
];
