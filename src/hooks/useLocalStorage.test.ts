import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns the initial value when storage is empty', () => {
    const { result } = renderHook(() => useLocalStorage('test', 'initial'));

    expect(result.current[0]).toBe('initial');
  });

  it('reads the saved value from localStorage', () => {
    localStorage.setItem('test', JSON.stringify('saved'));

    const { result } = renderHook(() => useLocalStorage('test', 'initial'));

    expect(result.current[0]).toBe('saved');
  });

  it('updates the value and saves it to localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('test', 'initial'));

    act(() => {
      result.current[1]('updated');
    });

    expect(result.current[0]).toBe('updated');
    expect(localStorage.getItem('test')).toBe('"updated"');
  });

  it('supports objects and arrays', () => {
    const initialValue = [{ id: '1', name: 'London' }];
    const { result } = renderHook(() => useLocalStorage('cities', initialValue));

    expect(result.current[0]).toEqual(initialValue);
  });

  it('returns the initial value when stored JSON is invalid', () => {
    localStorage.setItem('test', '{invalid json');

    const { result } = renderHook(() => useLocalStorage('test', 'initial'));

    expect(result.current[0]).toBe('initial');
  });
});
