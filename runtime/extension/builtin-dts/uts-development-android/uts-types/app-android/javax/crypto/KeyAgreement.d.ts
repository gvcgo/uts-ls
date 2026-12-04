import Provider from '../../java/security/Provider';
import Key from '../../java/security/Key';
import SecureRandom from '../../java/security/SecureRandom';
import KeyAgreementSpi from '../../javax/crypto/KeyAgreementSpi';
import Class from '../../java/lang/Class';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
import SecretKey from '../../javax/crypto/SecretKey';
export default class KeyAgreement {
    public static class: Class<KeyAgreement>;
    protected constructor(param0: KeyAgreementSpi, param1: Provider, param2: string);
    public getProvider(): Provider;
    public init(param0: Key, param1: SecureRandom): void;
    public init(param0: Key, param1: AlgorithmParameterSpec): void;
    public getAlgorithm(): string;
    public init(param0: Key): void;
    public init(param0: Key, param1: AlgorithmParameterSpec, param2: SecureRandom): void;
    public doPhase(param0: Key, param1: boolean): Key;
    public generateSecret(param0: string): SecretKey;
    public generateSecret(): number[];
    public generateSecret(param0: number[], param1: number): number;
    public static getInstance(param0: string): KeyAgreement;
    public static getInstance(param0: string, param1: string): KeyAgreement;
    public static getInstance(param0: string, param1: Provider): KeyAgreement;
}
