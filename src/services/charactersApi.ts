
import type { Character, CharactersResponse } from '../types/character';

const API_URL = 'https://rickandmortyapi.com/api';

export async function getCharacters(
  page: number,
  search: string,
): Promise<CharactersResponse> {
  const params = new URLSearchParams({
    page: String(page),
  });

  if (search.trim()) {
    params.set('name', search.trim());
  }

  const response = await fetch(
    `${API_URL}/character/?${params.toString()}`,
  );

  if (!response.ok) {
    throw new Error('Characters not found');
  }

  return response.json() as Promise<CharactersResponse>;
}

export async function getCharacter(id: string): Promise<Character> {
  const response = await fetch(`${API_URL}/character/${id}`);

  if (!response.ok) {
    throw new Error('Character not found');
  }

  return response.json() as Promise<Character>;
}
