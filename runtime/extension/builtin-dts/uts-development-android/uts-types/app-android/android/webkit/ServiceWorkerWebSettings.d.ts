import Class from '../../java/lang/Class';
export default class ServiceWorkerWebSettings {
    public static class: Class<ServiceWorkerWebSettings>;
    public constructor();
    public setAllowFileAccess(param0: boolean): void;
    public getBlockNetworkLoads(): boolean;
    public getCacheMode(): number;
    public getAllowFileAccess(): boolean;
    public setCacheMode(param0: number): void;
    public setAllowContentAccess(param0: boolean): void;
    public setBlockNetworkLoads(param0: boolean): void;
    public getAllowContentAccess(): boolean;
}
