import ExemptionMechanismSpi from '../../javax/crypto/ExemptionMechanismSpi';
import AlgorithmParameters from '../../java/security/AlgorithmParameters';
import Provider from '../../java/security/Provider';
import Key from '../../java/security/Key';
import Class from '../../java/lang/Class';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
export default class ExemptionMechanism {
    public static class: Class<ExemptionMechanism>;
    protected constructor(param0: ExemptionMechanismSpi, param1: Provider, param2: string);
    public getProvider(): Provider;
    public genExemptionBlob(param0: number[], param1: number): number;
    public getOutputSize(param0: number): number;
    public getName(): string;
    public init(param0: Key, param1: AlgorithmParameterSpec): void;
    public init(param0: Key): void;
    public isCryptoAllowed(param0: Key): boolean;
    public init(param0: Key, param1: AlgorithmParameters): void;
    public genExemptionBlob(param0: number[]): number;
    public genExemptionBlob(): number[];
    public static getInstance(param0: string, param1: Provider): ExemptionMechanism;
    public static getInstance(param0: string): ExemptionMechanism;
    public static getInstance(param0: string, param1: string): ExemptionMechanism;
}
