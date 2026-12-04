import Key from '../../java/security/Key';
import KeySpec from '../../java/security/spec/KeySpec';
import KeyFactorySpi from '../../java/security/KeyFactorySpi';
import PrivateKey from '../../java/security/PrivateKey';
import PublicKey from '../../java/security/PublicKey';
import Class from '../../java/lang/Class';
import Provider from '../../java/security/Provider';
export default class KeyFactory {
    public static class: Class<KeyFactory>;
    protected constructor(param0: KeyFactorySpi, param1: Provider, param2: string);
    public getProvider(): Provider;
    public generatePrivate(param0: KeySpec): PrivateKey;
    public generatePublic(param0: KeySpec): PublicKey;
    public getKeySpec<T>(param0: Key, param1: Class<any>): KeySpec;
    public getAlgorithm(): string;
    public translateKey(param0: Key): Key;
    public static getInstance(param0: string): KeyFactory;
    public static getInstance(param0: string, param1: string): KeyFactory;
    public static getInstance(param0: string, param1: Provider): KeyFactory;
}
