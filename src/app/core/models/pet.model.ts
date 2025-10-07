export type Species = 'Perro' | 'Gato' | 'Ave' | 'Conejo' | 'Reptil' | 'Otro';


export interface Pet {
id: string;
name: string;
species: Species;
breed?: string;
sex?: 'M' | 'H';
birthDate?: string; // ISO
ownerId: string;
notes?: string;
}
