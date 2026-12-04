import SecureRandom from '../../java/security/SecureRandom';
import KeyGeneratorSpi from '../../javax/crypto/KeyGeneratorSpi';
import Class from '../../java/lang/Class';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
import SecretKey from '../../javax/crypto/SecretKey';
import Provider from '../../java/security/Provider';
export default class KeyGenerator {
    public static class: Class<KeyGenerator>;
    protected constructor(param0: KeyGeneratorSpi, param1: Provider, param2: string);
    public getProvider(): Provider;
    public init(param0: AlgorithmParameterSpec, param1: SecureRandom): void;
    public init(param0: AlgorithmParameterSpec): void;
    public init(param0: number): void;
    public init(param0: number, param1: SecureRandom): void;
    public init(param0: SecureRandom): void;
    public getAlgorithm(): string;
    public generateKey(): SecretKey;
    public static getInstance(param0: string): KeyGenerator;
    public static getInstance(param0: string, param1: Provider): KeyGenerator;
    public static getInstance(param0: string, param1: string): KeyGenerator;
}
