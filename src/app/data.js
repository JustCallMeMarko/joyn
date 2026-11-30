// Sample data for the hackathon prototype.
// Stops are fixed pickup/drop-off points along Aguinaldo Highway, in driving
// order (north -> south). `km` is the distance from the first stop.
// These distances are approximations for the demo, not surveyed values.
export const STOPS = [
  { id: 'zapote', name: 'Zapote', town: 'Bacoor', km: 0 },
  { id: 'sm-bacoor', name: 'SM Bacoor', town: 'Bacoor', km: 3 },
  { id: 'imus-bayan', name: 'Imus Bayan', town: 'Imus', km: 9 },
  { id: 'robinsons-imus', name: 'Robinsons Imus', town: 'Imus', km: 11 },
  { id: 'anabu', name: 'Anabu', town: 'Imus', km: 13 },
  { id: 'salitran', name: 'Salitran', town: 'Dasmariñas', km: 17 },
  { id: 'pala-pala', name: 'Pala-Pala', town: 'Dasmariñas', km: 20 },
  { id: 'sm-dasma', name: 'SM Dasma', town: 'Dasmariñas', km: 22 },
];

export const stopById = (id) => STOPS.find((s) => s.id === id);
export const stopIndex = (id) => STOPS.findIndex((s) => s.id === id);

// Routes other verified drivers have already posted (seed data).
export const SEED_ROUTES = [
  {
    id: 'r1', driver: { name: 'Paolo R.', school: 'DLSU-D', car: 'White Vios · NBC 1234', rating: 4.9, trips: 42 },
    from: 'zapote', to: 'sm-dasma', time: '07:05', seats: 2, kmPerLiter: 14,
  },
  {
    id: 'r2', driver: { name: 'Bea S.', school: 'LPU Cavite', car: 'Gray Mirage · DAE 5521', rating: 4.8, trips: 17 },
    from: 'sm-bacoor', to: 'sm-dasma', time: '07:20', seats: 1, kmPerLiter: 18,
  },
  {
    id: 'r3', driver: { name: 'Migs T.', school: 'DLSU-D', car: 'Blue Innova · NAB 9087', rating: 5.0, trips: 63 },
    from: 'zapote', to: 'pala-pala', time: '07:40', seats: 3, kmPerLiter: 11,
  },
  {
    id: 'r4', driver: { name: 'Ana L.', school: 'EAC Cavite', car: 'Red Brio · DCQ 3310', rating: 4.7, trips: 9 },
    from: 'imus-bayan', to: 'sm-dasma', time: '08:15', seats: 2, kmPerLiter: 16,
  },
];
