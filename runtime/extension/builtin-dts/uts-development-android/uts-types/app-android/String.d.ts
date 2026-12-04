declare interface String {
	toString(): string;

	getBytes(param0: string): number[];
	getBytes(param0: import('./java/nio/charset/Charset').default): number[];
	getBytes(param0: number, param1: number, param2: number[], param3: number): void;
	getBytes(): number[];

	codePointCount(param0: number, param1: number): number;

	concat(param0: string): string;

	trim(): string;

	toCharArray(): string[];

	replace(param0: string, param1: string): string;
	replace(param0: import('./java/lang/CharSequence').default, param1: import('./java/lang/CharSequence').default): string;

	length(): number;

	contentEquals(param0: typeof import('./java/lang/StringBuffer')): boolean;
	contentEquals(param0: import('./java/lang/CharSequence').default): boolean;

	hashCode(): number;

	equals(param0: Object): boolean;

	indexOf(param0: number): number;
	indexOf(param0: string): number;
	indexOf(param0: number, param1: number): number;
	indexOf(param0: string, param1: number): number;

	lastIndexOf(param0: number): number;
	lastIndexOf(param0: string): number;
	lastIndexOf(param0: string, param1: number): number;
	lastIndexOf(param0: number, param1: number): number;

	regionMatches(param0: boolean, param1: number, param2: string, param3: number, param4: number): boolean;
	regionMatches(param0: number, param1: string, param2: number, param3: number): boolean;

	compareToIgnoreCase(param0: string): number;

	matches(param0: string): boolean;

	endsWith(param0: string): boolean;

	toLowerCase(): string;
	toLowerCase(param0: import('./java/util/Locale').default): string;

	startsWith(param0: string, param1: number): boolean;
	startsWith(param0: string): boolean;

	codePointBefore(param0: number): number;

	offsetByCodePoints(param0: number, param1: number): number;

	intern(): string;

	substring(param0: number): string;
	substring(param0: number, param1: number): string;

	codePointAt(param0: number): number;

	contains(param0: import('./java/lang/CharSequence').default): boolean;

	charAt(param0: number): string;

	replaceAll(param0: string, param1: string): string;

	split(param0: string): string[];
	split(param0: string, param1: number): string[];

	toUpperCase(): string;
	toUpperCase(param0: import('./java/util/Locale').default): string;

	getChars(param0: number, param1: number, param2: string[], param3: number): void;

	compareTo(param0: string): number;
	compareTo(param0: Object): number;

	subSequence(param0: number, param1: number): import('./java/nio/charset/Charset').default;

	isEmpty(): boolean;

	replaceFirst(param0: string, param1: string): string;

	equalsIgnoreCase(param0: string): boolean;
}
