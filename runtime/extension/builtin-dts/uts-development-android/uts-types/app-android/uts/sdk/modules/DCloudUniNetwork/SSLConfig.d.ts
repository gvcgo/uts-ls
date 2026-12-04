import Class from '../../../../java/lang/Class';
export default class SSLConfig {
    public static class: Class<SSLConfig>;
    public constructor();
    public setStorePass(param0: string): void;
    public setKeystore(param0: string): void;
    public setCa(param0: string[]): void;
    public getStorePass(): string;
    public getCa(): string[] | undefined;
    public getKeystore(): string;
}
