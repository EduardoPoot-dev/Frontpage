interface DataItem {
  id: number;
  name: string;
  primaryColor: string;
  secondaryColor: string;
}

const data: DataItem[] = [
  { id: 1, name: 'frontend', primaryColor: '#155dfc', secondaryColor: '#155dfc' },
  { id: 2, name: 'design', primaryColor: '#e60076', secondaryColor: '#fce7f3' },
  { id: 3, name: 'backend & devops', primaryColor: '#e17100', secondaryColor: '#fef3c6' },
  { id: 4, name: 'general tech', primaryColor: '#4f39f6', secondaryColor: '#e0e7ff' },
  { id: 5, name: 'ai & ml', primaryColor: '#9810fa', secondaryColor: '#f3e8ff' },
];
export default data