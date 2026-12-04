import Class from '../../../java/lang/Class';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
export default class MGF1ParameterSpec implements AlgorithmParameterSpec {
    public static class: Class<MGF1ParameterSpec>;
    public static SHA256: MGF1ParameterSpec;
    public static SHA512: MGF1ParameterSpec;
    public static SHA224: MGF1ParameterSpec;
    public static SHA384: MGF1ParameterSpec;
    public static SHA1: MGF1ParameterSpec;
    public constructor(param0: string);
    public getDigestAlgorithm(): string;
}
