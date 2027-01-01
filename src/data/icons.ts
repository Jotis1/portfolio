import {
	Announcement01,
	Award01,
	Certificate01,
	ClipboardCheck,
	Code02,
	File06,
	FileCheck02,
	Globe01,
	GraduationHat02,
	Key01,
	LayersThree01,
	Lock01,
	MarkerPin01,
	Palette,
	SearchLg,
	Share07,
	ShieldTick,
	Speedometer03,
	Target04,
	Zap,
} from "@untitledui/icons";

/** The icon of each thing of a list, in the order of the list. `test/data.test.ts` checks that none is missing. */
export const ICONS = {
	how: [Palette, LayersThree01, Speedometer03, FileCheck02],
	reach: [MarkerPin01, Globe01, Share07],
	areas: [SearchLg, ShieldTick, Target04, Key01, Lock01, ClipboardCheck, Zap, File06, Announcement01],
	jobs: [ShieldTick, Code02],
	education: [GraduationHat02, Code02, Certificate01, Award01],
} as const;
