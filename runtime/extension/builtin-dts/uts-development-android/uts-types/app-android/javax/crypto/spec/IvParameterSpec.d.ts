import Class from '../../../java/lang/Class';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
export default class IvParameterSpec implements AlgorithmParameterSpec {
    public static class: Class<IvParameterSpec>;
    public constructor(param0: number[], param1: number, param2: number);
    public constructor(param0: number[]);
    public getIV(): number[];
}
