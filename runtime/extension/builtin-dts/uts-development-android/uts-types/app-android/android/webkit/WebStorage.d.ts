import ValueCallback from '../../android/webkit/ValueCallback';
import QuotaUpdater from '../../android/webkit/WebStorage/QuotaUpdater';
import Origin from '../../android/webkit/WebStorage/Origin';
import Class from '../../java/lang/Class';
export default class WebStorage {
    public static class: Class<WebStorage>;
    static Origin: typeof Origin;
    static QuotaUpdater: typeof QuotaUpdater;
    public constructor();
    public getQuotaForOrigin(param0: string, param1: ValueCallback<any>): void;
    public setQuotaForOrigin(param0: string, param1: number): void;
    public deleteOrigin(param0: string): void;
    public getOrigins(param0: ValueCallback<any>): void;
    public getUsageForOrigin(param0: string, param1: ValueCallback<any>): void;
    public deleteAllData(): void;
    public static getInstance(): WebStorage;
}
