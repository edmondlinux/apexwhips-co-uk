import townAddresses from '@/data/town-addresses.json';

function normalize(name: string): string {
  return name.toLowerCase().replace(/[-\s]+/g, ' ').trim();
}

const addressMap = new Map(
  townAddresses.map((entry) => [normalize(entry.town), entry.address])
);

export function getTownAddress(cityName: string): string | null {
  return addressMap.get(normalize(cityName)) ?? null;
}
