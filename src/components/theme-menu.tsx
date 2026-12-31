"use client";

import { Button, Dropdown } from "@jotis-me/react";
import { type ThemeChoice, useTheme } from "@jotis-me/react/theme";
import { Monitor01, Moon01, Sun } from "@untitledui/icons";
import type { Messages } from "@/data/messages/es";

const ICONS = { system: Monitor01, light: Sun, dark: Moon01 } as const;
const CHOICES: readonly ThemeChoice[] = ["system", "light", "dark"];

/** Chooses the theme: the one of the system, light or dark. */
export function ThemeMenu({ texts }: { texts: Messages["theme"] }) {
	const [theme, setTheme] = useTheme();
	return (
		<Dropdown
			trigger={<Button hierarchy="tertiary" size="sm" iconOnly={ICONS[theme]} label={texts.label} />}
			value={theme}
			onChange={(value) => {
				const choice = CHOICES.find((option) => option === value);
				if (choice) setTheme(choice);
			}}
			items={CHOICES.map((choice) => ({ value: choice, label: texts[choice], icon: ICONS[choice] }))}
		/>
	);
}
