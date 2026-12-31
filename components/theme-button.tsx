'use client';

import { ButtonUtility } from '@jotis-me/react';
import { useTheme } from '@jotis-me/react/theme';
import { Moon01, Sun } from '@untitledui/icons';

export function ThemeButton() {
    const [theme, setTheme] = useTheme();
    const dark = theme === 'dark';

    return (
        <ButtonUtility
            icon={dark ? Sun : Moon01}
            label={dark ? 'Light theme' : 'Dark theme'}
            tooltipPlacement='bottom'
            onClick={() => setTheme(dark ? 'light' : 'dark')}
        />
    );
}
