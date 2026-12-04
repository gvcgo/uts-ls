import KeySpec from '../../../java/security/spec/KeySpec';
import Class from '../../../java/lang/Class';
export default class DESedeKeySpec implements KeySpec {
    public static class: Class<DESedeKeySpec>;
    public static DES_EDE_KEY_LEN: number;
    public constructor(param0: number[]);
    public constructor(param0: number[], param1: number);
    public getKey(): number[];
    public static isParityAdjusted(param0: number[], param1: number): boolean;
}
