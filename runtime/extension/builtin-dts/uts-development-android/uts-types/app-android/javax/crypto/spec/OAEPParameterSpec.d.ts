import PSource from '../../../javax/crypto/spec/PSource';
import Class from '../../../java/lang/Class';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
export default class OAEPParameterSpec implements AlgorithmParameterSpec {
    public static class: Class<OAEPParameterSpec>;
    public static DEFAULT: OAEPParameterSpec;
    public constructor(param0: string, param1: string, param2: AlgorithmParameterSpec, param3: PSource);
    public getDigestAlgorithm(): string;
    public getMGFParameters(): AlgorithmParameterSpec;
    public getPSource(): PSource;
    public getMGFAlgorithm(): string;
}
