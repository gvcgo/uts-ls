import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
export default class RC2ParameterSpec implements AlgorithmParameterSpec {
    public static class: Class<RC2ParameterSpec>;
    public constructor(param0: number);
    public constructor(param0: number, param1: number[], param2: number);
    public constructor(param0: number, param1: number[]);
    public getEffectiveKeyBits(): number;
    public equals(param0: Object): boolean;
    public getIV(): number[];
    public hashCode(): number;
}
