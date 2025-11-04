import { useState, useEffect } from 'react';
import type { Dispatch, SetStateAction } from 'react';

function useLocalStorage<T>(key: string, initialValue: T | (() => T)) {
    const isBrowser = typeof window !== 'undefined';

    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            if (!isBrowser) {
                return typeof initialValue === 'function'
                    ? (initialValue as () => T)()
                    : initialValue;
            }
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) as T : (typeof initialValue === 'function' ? (initialValue as () => T)() : initialValue);
        } catch (error) {
            console.error('useLocalStorage init error:', error);
            return typeof initialValue === 'function' ? (initialValue as () => T)() : initialValue;
        }
    });

    const setValue: Dispatch<SetStateAction<T>> = (value) => {
        try {
            setStoredValue((prev) => {
                const valueToStore = value instanceof Function ? (value as (prev: T) => T)(prev) : value;
                try {
                    if (isBrowser) {
                        window.localStorage.setItem(key, JSON.stringify(valueToStore));
                    }
                } catch (e) {
                    console.error('useLocalStorage setItem error:', e);
                }
                return valueToStore;
            });
        } catch (error) {
            console.error('useLocalStorage setValue error:', error);
        }
    };

    useEffect(() => {
        if (!isBrowser) return;
        const handleStorage = (event: StorageEvent) => {
            if (event.key === key) {
                try {
                    if (event.newValue) {
                        setStoredValue(JSON.parse(event.newValue) as T);
                    } else {
                        // key was removed
                        setStoredValue(typeof initialValue === 'function' ? (initialValue as () => T)() : initialValue);
                    }
                } catch (e) {
                    console.error('useLocalStorage storage event parse error:', e);
                }
            }
        };

        // keep state in sync if localStorage changes in other tabs
        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, [key, isBrowser, initialValue]);

    return [storedValue, setValue] as const;
}

export default useLocalStorage;