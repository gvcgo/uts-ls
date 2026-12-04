import KeyStore from '../../../java/security/KeyStore';
import KeyManager from '../../../javax/net/ssl/KeyManager';
import KeyManagerFactorySpi from '../../../javax/net/ssl/KeyManagerFactorySpi';
import Provider from '../../../java/security/Provider';
import ManagerFactoryParameters from '../../../javax/net/ssl/ManagerFactoryParameters';
import Class from '../../../java/lang/Class';
export default class KeyManagerFactory {
    public static class: Class<KeyManagerFactory>;
    protected constructor(param0: KeyManagerFactorySpi, param1: Provider, param2: string);
    public getProvider(): Provider;
    public init(param0: KeyStore, param1: string[]): void;
    public getKeyManagers(): KeyManager[];
    public init(param0: ManagerFactoryParameters): void;
    public getAlgorithm(): string;
    public static getDefaultAlgorithm(): string;
    public static getInstance(param0: string, param1: string): KeyManagerFactory;
    public static getInstance(param0: string, param1: Provider): KeyManagerFactory;
    public static getInstance(param0: string): KeyManagerFactory;
}
