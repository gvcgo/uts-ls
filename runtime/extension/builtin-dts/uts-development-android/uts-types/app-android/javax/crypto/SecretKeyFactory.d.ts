import KeySpec from '../../java/security/spec/KeySpec';
import SecretKeyFactorySpi from '../../javax/crypto/SecretKeyFactorySpi';
import Class from '../../java/lang/Class';
import SecretKey from '../../javax/crypto/SecretKey';
import Provider from '../../java/security/Provider';
export default class SecretKeyFactory {
    public static class: Class<SecretKeyFactory>;
    protected constructor(param0: SecretKeyFactorySpi, param1: Provider, param2: string);
    public getProvider(): Provider;
    public getKeySpec(param0: SecretKey, param1: Class<any>): KeySpec;
    public generateSecret(param0: KeySpec): SecretKey;
    public getAlgorithm(): string;
    public translateKey(param0: SecretKey): SecretKey;
    public static getInstance(param0: string, param1: Provider): SecretKeyFactory;
    public static getInstance(param0: string): SecretKeyFactory;
    public static getInstance(param0: string, param1: string): SecretKeyFactory;
}
