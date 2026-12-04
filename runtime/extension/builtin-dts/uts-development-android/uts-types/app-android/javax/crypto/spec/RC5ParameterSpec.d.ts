import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
export default class RC5ParameterSpec implements AlgorithmParameterSpec {
    public static class: Class<RC5ParameterSpec>;
    public constructor(param0: number, param1: number, param2: number, param3: number[]);
    public constructor(param0: number, param1: number, param2: number, param3: number[], param4: number);
    public constructor(param0: number, param1: number, param2: number);
    public getRounds(): number;
    public equals(param0: Object): boolean;
    public getVersion(): number;
    public getIV(): number[];
    public getWordSize(): number;
    public hashCode(): number;
}
