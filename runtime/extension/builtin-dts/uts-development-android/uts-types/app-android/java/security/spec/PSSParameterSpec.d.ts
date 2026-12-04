import Class from '../../../java/lang/Class';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
export default class PSSParameterSpec implements AlgorithmParameterSpec {
    public static class: Class<PSSParameterSpec>;
    public static DEFAULT: PSSParameterSpec;
    public constructor(param0: number);
    public constructor(param0: string, param1: string, param2: AlgorithmParameterSpec, param3: number, param4: number);
    public getDigestAlgorithm(): string;
    public getMGFParameters(): AlgorithmParameterSpec;
    public getMGFAlgorithm(): string;
    public getTrailerField(): number;
    public getSaltLength(): number;
}
