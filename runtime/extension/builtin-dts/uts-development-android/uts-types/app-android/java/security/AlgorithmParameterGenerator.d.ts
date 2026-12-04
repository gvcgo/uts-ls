import SecureRandom from '../../java/security/SecureRandom';
import AlgorithmParameterGeneratorSpi from '../../java/security/AlgorithmParameterGeneratorSpi';
import Class from '../../java/lang/Class';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
import AlgorithmParameters from '../../java/security/AlgorithmParameters';
import Provider from '../../java/security/Provider';
export default class AlgorithmParameterGenerator {
    public static class: Class<AlgorithmParameterGenerator>;
    protected constructor(param0: AlgorithmParameterGeneratorSpi, param1: Provider, param2: string);
    public getProvider(): Provider;
    public init(param0: AlgorithmParameterSpec, param1: SecureRandom): void;
    public init(param0: AlgorithmParameterSpec): void;
    public init(param0: number): void;
    public init(param0: number, param1: SecureRandom): void;
    public generateParameters(): AlgorithmParameters;
    public getAlgorithm(): string;
    public static getInstance(param0: string, param1: string): AlgorithmParameterGenerator;
    public static getInstance(param0: string): AlgorithmParameterGenerator;
    public static getInstance(param0: string, param1: Provider): AlgorithmParameterGenerator;
}
