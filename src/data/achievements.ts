export interface Achievement {
  type: 'WINNER' | 'TOP_10' | 'FINALIST' | 'HONOR';
  title: string;
  year: number;
}

export const achievements: Achievement[] = [
  {
    type: 'WINNER',
    title: 'Ecell YUKTA Business Hackathon',
    year: 2026,
  },
  {
    type: 'WINNER',
    title: 'Avishkar DEV CLASH',
    year: 2026,
  },
  {
    type: 'TOP_10',
    title: 'MCCIA National Hackathon',
    year: 2026,
  },
];
