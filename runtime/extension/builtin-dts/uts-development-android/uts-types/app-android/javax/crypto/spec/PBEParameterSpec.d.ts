import Class from '../../../java/lang/Class';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
export default class PBEParameterSpec implements AlgorithmParameterSpec {
    public static class: Class<PBEParameterSpec>;
    public constructor(param0: number[], param1: number, param2: AlgorithmParameterSpec);
    public constructor(param0: number[], param1: number);
    public getParameterSpec(): AlgorithmParameterSpec;
    public getSalt(): number[];
    public getIterationCount(): number;
}
