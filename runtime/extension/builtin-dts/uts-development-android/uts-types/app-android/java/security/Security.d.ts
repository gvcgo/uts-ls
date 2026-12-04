import Map from '../../java/util/Map';
import Set from '../../java/util/Set';
import Class from '../../java/lang/Class';
import Provider from '../../java/security/Provider';
export default class Security {
    public static class: Class<Security>;
    public static getProviders(param0: Map<any, any>): Provider[];
    public static removeProvider(param0: string): void;
    public static getAlgorithmProperty(param0: string, param1: string): string;
    public static getProviders(): Provider[];
    public static addProvider(param0: Provider): number;
    public static getProvider(param0: string): Provider;
    public static getProperty(param0: string): string;
    public static insertProviderAt(param0: Provider, param1: number): number;
    public static getAlgorithms(param0: string): Set<any>;
    public static getProviders(param0: string): Provider[];
    public static setProperty(param0: string, param1: string): void;
}
