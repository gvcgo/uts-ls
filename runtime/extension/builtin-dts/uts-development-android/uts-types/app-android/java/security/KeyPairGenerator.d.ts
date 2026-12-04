import SecureRandom from '../../java/security/SecureRandom';
import KeyPair from '../../java/security/KeyPair';
import KeyPairGeneratorSpi from '../../java/security/KeyPairGeneratorSpi';
import Class from '../../java/lang/Class';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
import Provider from '../../java/security/Provider';
export default class KeyPairGenerator extends KeyPairGeneratorSpi {
    public static class: Class<KeyPairGenerator>;
    protected constructor(param0: string);
    public getProvider(): Provider;
    public genKeyPair(): KeyPair;
    public generateKeyPair(): KeyPair;
    public initialize(param0: number): void;
    public initialize(param0: number, param1: SecureRandom): void;
    public initialize(param0: AlgorithmParameterSpec, param1: SecureRandom): void;
    public getAlgorithm(): string;
    public initialize(param0: AlgorithmParameterSpec): void;
    public static getInstance(param0: string, param1: string): KeyPairGenerator;
    public static getInstance(param0: string, param1: Provider): KeyPairGenerator;
    public static getInstance(param0: string): KeyPairGenerator;
}
