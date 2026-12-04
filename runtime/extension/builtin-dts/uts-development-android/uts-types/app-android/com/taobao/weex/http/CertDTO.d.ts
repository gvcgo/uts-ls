import Class from '../../../../java/lang/Class';
export default class CertDTO implements io.dcloud.common.DHInterface.IReflectAble {
    public static class: Class<CertDTO>;
    public client: string;
    public server: string[];
    public host: string;
    public clientPassword: string;
    public constructor();
    public getClientPassword(): string;
    public setClient(param0: string): void;
    public getServer(): string[];
    public setClientPassword(param0: string): void;
    public getClient(): string;
    public setHost(param0: string): void;
    public setServer(param0: string[]): void;
    public getHost(): string;
}
