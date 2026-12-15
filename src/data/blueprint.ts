export interface BlueprintNode {
  id: string
  label: string
  sub: string
  href: string
  position: [number, number, number]
  size: [number, number, number]
}

export const BLUEPRINT_NODES: BlueprintNode[] = [
  {
    id: 'services',
    label: 'SERVICES',
    sub: '7 core capabilities: Web, Apps, NFC & Billing.',
    href: '#services',
    position: [-1.1, 0.55, 0.4],
    size: [1.1, 0.9, 1.1],
  },
  {
    id: 'work',
    label: 'SELECTED WORK',
    sub: 'WardCare, Office Entry & Hospitality sites.',
    href: '#portfolio',
    position: [0.95, 0.75, -0.5],
    size: [1.0, 1.25, 1.0],
  },
  {
    id: 'pricing',
    label: 'PRICING',
    sub: 'Transparent Web, App & Marketing tiers.',
    href: '#pricing',
    position: [-0.75, -0.7, -0.9],
    size: [0.95, 0.75, 0.95],
  },
  {
    id: 'contact',
    label: 'CONTACT',
    sub: 'Pune office, WhatsApp & live enquiry.',
    href: '#contact',
    position: [1.05, -0.55, 0.75],
    size: [1.05, 0.85, 1.05],
  },
]
