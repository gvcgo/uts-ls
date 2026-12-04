import TrustManagerFactorySpi from '../../../javax/net/ssl/TrustManagerFactorySpi';
import ManagerFactoryParameters from '../../../javax/net/ssl/ManagerFactoryParameters';
import TrustManager from '../../../javax/net/ssl/TrustManager';
import KeyStore from '../../../java/security/KeyStore';
import Class from '../../../java/lang/Class';
import Provider from '../../../java/security/Provider';
export default class TrustManagerFactory {
    public static class: Class<TrustManagerFactory>;
    protected constructor(param0: TrustManagerFactorySpi, param1: Provider, param2: string);
    public getProvider(): Provider;
    public init(param0: KeyStore): void;
    public init(param0: ManagerFactoryParameters): void;
    public getTrustManagers(): TrustManager[];
    public getAlgorithm(): string;
    public static getDefaultAlgorithm(): string;
    public static getInstance(param0: string): TrustManagerFactory;
    public static getInstance(param0: string, param1: string): TrustManagerFactory;
    public static getInstance(param0: string, param1: Provider): TrustManagerFactory;
}
