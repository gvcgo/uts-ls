import Class from '../../../java/lang/Class';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
export default class GCMParameterSpec implements AlgorithmParameterSpec {
    public static class: Class<GCMParameterSpec>;
    public constructor(param0: number, param1: number[], param2: number, param3: number);
    public constructor(param0: number, param1: number[]);
    public getTLen(): number;
    public getIV(): number[];
}
