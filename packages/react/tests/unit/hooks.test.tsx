import { describe, test, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { StratoProvider, useStrato, useStratoTheme, useStratoStyle, useStratoClasses } from '../../src/index';

describe('React Hooks', () => {
  describe('useStrato', () => {
    test('debería generar clases CSS desde string', () => {
      const { result } = renderHook(() => useStrato('p-4 bg-white rounded'));

      expect(result.current).toBe('p-4 bg-white rounded');
    });

    test('debería generar clases CSS desde array', () => {
      const { result } = renderHook(() => useStrato(['p-4', 'bg-white', 'rounded']));

      expect(result.current).toBe('p-4 bg-white rounded');
    });

    test('debería manejar undefined', () => {
      const { result } = renderHook(() => useStrato(undefined));

      expect(result.current).toBe('');
    });

    test('debería manejar array vacío', () => {
      const { result } = renderHook(() => useStrato([]));

      expect(result.current).toBe('');
    });

    test('debería funcionar dentro de StratoProvider', () => {
      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <StratoProvider>{children}</StratoProvider>
      );

      const { result } = renderHook(() => useStrato('p-4 m-2'), { wrapper });

      expect(result.current).toBe('p-4 m-2');
    });
  });

  describe('useStratoTheme', () => {
    test('debería retornar el theme por defecto', () => {
      const { result } = renderHook(() => useStratoTheme());

      expect(result.current).toBeDefined();
      expect(typeof result.current).toBe('object');
    });

    test('debería incluir colores en el theme', () => {
      const { result } = renderHook(() => useStratoTheme());

      expect(result.current.colors).toBeDefined();
    });

    test('debería funcionar con StratoProvider customizado', () => {
      const customTheme = {
        colors: {
          primary: '#ff0000'
        }
      };

      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <StratoProvider config={{ theme: customTheme }}>{children}</StratoProvider>
      );

      const { result } = renderHook(() => useStratoTheme(), { wrapper });

      expect(result.current).toBeDefined();
    });
  });

  describe('useStratoStyle', () => {
    test('debería generar estilos inline desde utilities', () => {
      const { result } = renderHook(() => useStratoStyle('p-4 bg-white rounded'));

      expect(result.current).toBeDefined();
      expect(typeof result.current).toBe('object');
    });

    test('debería manejar padding utilities', () => {
      const { result } = renderHook(() => useStratoStyle('p-4'));

      expect(result.current).toHaveProperty('padding');
    });

    test('debería manejar margin utilities', () => {
      const { result } = renderHook(() => useStratoStyle('m-2'));

      expect(result.current).toHaveProperty('margin');
    });

    test('debería manejar background color utilities', () => {
      const { result } = renderHook(() => useStratoStyle('bg-white'));

      expect(result.current).toHaveProperty('backgroundColor');
    });

    test('debería manejar display utilities', () => {
      const { result } = renderHook(() => useStratoStyle('flex'));

      expect(result.current).toHaveProperty('display', 'flex');
    });

    test('debería manejar flex utilities', () => {
      const { result } = renderHook(() => useStratoStyle('items-center justify-center'));

      expect(result.current).toHaveProperty('alignItems', 'center');
      expect(result.current).toHaveProperty('justifyContent', 'center');
    });

    test('debería manejar undefined', () => {
      const { result } = renderHook(() => useStratoStyle(undefined));

      expect(result.current).toEqual({});
    });

    test('debería manejar array vacío', () => {
      const { result } = renderHook(() => useStratoStyle([]));

      expect(result.current).toEqual({});
    });

    test('debería manejar múltiples utilities', () => {
      const { result } = renderHook(() => useStratoStyle('p-4 m-2 bg-white rounded'));

      expect(result.current).toBeDefined();
      expect(Object.keys(result.current).length).toBeGreaterThan(0);
    });
  });

  describe('useStratoClasses', () => {
    test('debería combinar múltiples clases', () => {
      const { result } = renderHook(() => useStratoClasses('p-4', 'bg-white', 'rounded'));

      expect(result.current).toBe('p-4 bg-white rounded');
    });

    test('debería filtrar valores falsy', () => {
      const { result } = renderHook(() =>
        useStratoClasses('p-4', false, 'bg-white', undefined, null, 'rounded')
      );

      expect(result.current).toBe('p-4 bg-white rounded');
    });

    test('debería manejar array vacío', () => {
      const { result } = renderHook(() => useStratoClasses());

      expect(result.current).toBe('');
    });

    test('debería manejar solo valores falsy', () => {
      const { result } = renderHook(() => useStratoClasses(false, undefined, null));

      expect(result.current).toBe('');
    });

    test('debería funcionar con clases condicionales', () => {
      const isActive = true;
      const { result } = renderHook(() =>
        useStratoClasses('p-4', isActive && 'bg-white', !isActive && 'bg-black')
      );

      expect(result.current).toBe('p-4 bg-white');
    });
  });

  describe('StratoProvider', () => {
    test('debería renderizar children', () => {
      const { result } = renderHook(() => useStrato('p-4'), {
        wrapper: ({ children }) => <StratoProvider>{children}</StratoProvider>
      });

      expect(result.current).toBe('p-4');
    });

    test('debería aceptar config vacía', () => {
      const { result } = renderHook(() => useStrato('p-4'), {
        wrapper: ({ children }) => <StratoProvider config={{}}>{children}</StratoProvider>
      });

      expect(result.current).toBe('p-4');
    });

    test('debería aceptar theme customizado', () => {
      const customTheme = {
        colors: {
          primary: '#ff0000'
        }
      };

      const { result } = renderHook(() => useStrato('p-4'), {
        wrapper: ({ children }) => (
          <StratoProvider config={{ theme: customTheme }}>{children}</StratoProvider>
        )
      });

      expect(result.current).toBe('p-4');
    });

    test('debería aceptar rules customizadas', () => {
      const customRules = [];

      const { result } = renderHook(() => useStrato('p-4'), {
        wrapper: ({ children }) => (
          <StratoProvider config={{ rules: customRules }}>{children}</StratoProvider>
        )
      });

      expect(result.current).toBe('p-4');
    });

    test('debería aceptar shortcuts customizados', () => {
      const customShortcuts = [];

      const { result } = renderHook(() => useStrato('p-4'), {
        wrapper: ({ children }) => (
          <StratoProvider config={{ shortcuts: customShortcuts }}>{children}</StratoProvider>
        )
      });

      expect(result.current).toBe('p-4');
    });
  });

  describe('Integration', () => {
    test('debería funcionar con múltiples hooks', () => {
      const { result } = renderHook(() => {
        const classes = useStrato('p-4 bg-white');
        const theme = useStratoTheme();
        const styles = useStratoStyle('rounded');

        return { classes, theme, styles };
      });

      expect(result.current.classes).toBe('p-4 bg-white');
      expect(result.current.theme).toBeDefined();
      expect(result.current.styles).toBeDefined();
    });
  });
});
