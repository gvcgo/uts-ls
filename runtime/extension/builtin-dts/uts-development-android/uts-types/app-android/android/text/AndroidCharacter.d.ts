import Class from '../../java/lang/Class';
export default class AndroidCharacter {
    public static class: Class<AndroidCharacter>;
    public static EAST_ASIAN_WIDTH_HALF_WIDTH: number;
    public static EAST_ASIAN_WIDTH_AMBIGUOUS: number;
    public static EAST_ASIAN_WIDTH_NARROW: number;
    public static EAST_ASIAN_WIDTH_FULL_WIDTH: number;
    public static EAST_ASIAN_WIDTH_NEUTRAL: number;
    public static EAST_ASIAN_WIDTH_WIDE: number;
    public constructor();
    public static getMirror(param0: string): string;
    public static getDirectionalities(param0: string[], param1: number[], param2: number): void;
    public static getEastAsianWidth(param0: string): number;
    public static getEastAsianWidths(param0: string[], param1: number, param2: number, param3: number[]): void;
    public static mirror(param0: string[], param1: number, param2: number): boolean;
}
