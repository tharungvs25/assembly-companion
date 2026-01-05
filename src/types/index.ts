export interface Product {
  id: string;
  name: string;
  description: string;
  icon: string;
  steps: number;
  estimatedTime: string;
}

export type RootStackParamList = {
  Home: undefined;
  AssemblyStep: { productId: string };
  MRStatus: undefined;
  Help: undefined;
  Completion: undefined;
  Settings: undefined;
};
