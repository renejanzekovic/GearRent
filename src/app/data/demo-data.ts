import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faLaptop, faCamera, faMicrophone, faDisplay, faVolumeHigh, faGamepad } from '@fortawesome/free-solid-svg-icons';

export interface EquipmentItem {
  id: number;
  name: string;
  category: string;
  inventoryCode: string;
  description: string;
  location: string;
  available: boolean;
  status: string;
  dailyRate: number;
  icon: IconDefinition;
  accent: string;
  features: string[];
}

export interface ReservationItem {
  id: string;
  equipmentName: string;
  inventoryCode: string;
  from: string;
  to: string;
  status: string;
  purpose: string;
  borrower: string;
}

export const EQUIPMENT: EquipmentItem[] = [
  { id: 1, name: 'Prenosnik Lenovo ThinkPad', category: 'Računalniki', inventoryCode: 'IT-001', description: 'Prenosnik za šolske projekte, programiranje in delo na poti.', location: 'Kabinet 12', available: true, status: 'Na voljo', dailyRate: 4, icon: faLaptop, accent: 'blue', features: ['Intel Core i5 procesor', '16 GB pomnilnika', '512 GB SSD', 'Polnilec in torba'] },
  { id: 2, name: 'Fotoaparat Canon EOS', category: 'Foto in video', inventoryCode: 'AV-014', description: 'Digitalni fotoaparat za fotografiranje dogodkov, projektov in vaj.', location: 'Medijska učilnica', available: true, status: 'Na voljo', dailyRate: 6, icon: faCamera, accent: 'purple', features: ['24 MP tipalo', 'Objektiv 18–55 mm', 'Polnilna baterija', 'Pomnilniška kartica'] },
  { id: 3, name: 'Brezžični mikrofon', category: 'Avdio', inventoryCode: 'AV-022', description: 'Brezžični mikrofon za govorne nastope, snemanje intervjujev in predstavitve.', location: 'Medijska učilnica', available: false, status: 'Izposojeno', dailyRate: 3, icon: faMicrophone, accent: 'orange', features: ['Brezžični sprejemnik', 'Doseg do 30 m', 'Polnilna baterija', 'Zaščitna torbica'] },
  { id: 4, name: 'Projektor Epson', category: 'Predstavitve', inventoryCode: 'PR-003', description: 'Projektor za predstavitve v učilnici, predavalnici ali na dogodku.', location: 'Kabinet 8', available: true, status: 'Na voljo', dailyRate: 5, icon: faDisplay, accent: 'green', features: ['Full HD prikaz', 'HDMI povezava', 'Prenosna torba', 'Daljinski upravljalnik'] },
  { id: 5, name: 'Zvočnik JBL PartyBox', category: 'Avdio', inventoryCode: 'AV-031', description: 'Prenosni zvočnik za šolske prireditve, športne dneve in druge dogodke.', location: 'Skladišče A', available: true, status: 'Na voljo', dailyRate: 4, icon: faVolumeHigh, accent: 'pink', features: ['Bluetooth povezava', 'Vgrajena baterija', 'Mikrofonski vhod', 'Ročaj za prenašanje'] },
  { id: 6, name: 'Igralni komplet', category: 'Ostalo', inventoryCode: 'OT-008', description: 'Komplet igralne opreme za projektne dneve in šolske dejavnosti.', location: 'Skladišče B', available: false, status: 'V vzdrževanju', dailyRate: 2, icon: faGamepad, accent: 'teal', features: ['Igralni kontrolerji', 'Kabli in adapterji', 'Transportna škatla', 'Evidenčni seznam'] }
];

export const RESERVATIONS: ReservationItem[] = [
  { id: 'GR-2026-041', equipmentName: 'Prenosnik Lenovo ThinkPad', inventoryCode: 'IT-001', from: '16. 12. 2026', to: '18. 12. 2026', status: 'Potrjeno', purpose: 'Projektno delo', borrower: 'Jan Novak' },
  { id: 'GR-2026-038', equipmentName: 'Fotoaparat Canon EOS', inventoryCode: 'AV-014', from: '19. 12. 2026', to: '20. 12. 2026', status: 'V obdelavi', purpose: 'Snemanje dogodka', borrower: 'Jan Novak' },
  { id: 'GR-2026-029', equipmentName: 'Brezžični mikrofon', inventoryCode: 'AV-022', from: '03. 12. 2026', to: '04. 12. 2026', status: 'Zaključeno', purpose: 'Predstavitev', borrower: 'Maja Kovač' }
];
