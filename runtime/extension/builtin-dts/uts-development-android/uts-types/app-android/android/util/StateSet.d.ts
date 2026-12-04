import Class from '../../java/lang/Class';
export default class StateSet {
    public static class: Class<StateSet>;
    public static WILD_CARD: number[];
    public static NOTHING: number[];
    public constructor();
    public static dump(param0: number[]): string;
    public static isWildCard(param0: number[]): boolean;
    public static stateSetMatches(param0: number[], param1: number): boolean;
    public static stateSetMatches(param0: number[], param1: number[]): boolean;
    public static trimStateSet(param0: number[], param1: number): number[];
}
