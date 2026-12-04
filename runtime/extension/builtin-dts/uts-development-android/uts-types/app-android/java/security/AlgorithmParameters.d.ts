import AlgorithmParametersSpi from '../../java/security/AlgorithmParametersSpi';
import Class from '../../java/lang/Class';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
import Provider from '../../java/security/Provider';
export default class AlgorithmParameters {
    public static class: Class<AlgorithmParameters>;
    protected constructor(param0: AlgorithmParametersSpi, param1: Provider, param2: string);
    public getProvider(): Provider;
    public getEncoded(): number[];
    public toString(): string;
    public init(param0: number[]): void;
    public getEncoded(param0: string): number[];
    public getParameterSpec<T>(param0: Class<any>): AlgorithmParameterSpec;
    public init(param0: number[], param1: string): void;
    public getAlgorithm(): string;
    public init(param0: AlgorithmParameterSpec): void;
    public static getInstance(param0: string, param1: Provider): AlgorithmParameters;
    public static getInstance(param0: string): AlgorithmParameters;
    public static getInstance(param0: string, param1: string): AlgorithmParameters;
}
