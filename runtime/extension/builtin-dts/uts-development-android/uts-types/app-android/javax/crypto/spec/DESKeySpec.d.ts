import KeySpec from '../../../java/security/spec/KeySpec';
import Class from '../../../java/lang/Class';
export default class DESKeySpec implements KeySpec {
    public static class: Class<DESKeySpec>;
    public static DES_KEY_LEN: number;
    public constructor(param0: number[]);
    public constructor(param0: number[], param1: number);
    public getKey(): number[];
    public static isWeak(param0: number[], param1: number): boolean;
    public static isParityAdjusted(param0: number[], param1: number): boolean;
}
