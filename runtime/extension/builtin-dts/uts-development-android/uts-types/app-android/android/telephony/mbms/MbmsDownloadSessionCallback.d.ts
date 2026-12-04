import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
export default class MbmsDownloadSessionCallback {
    public static class: Class<MbmsDownloadSessionCallback>;
    public constructor();
    public onFileServicesUpdated(param0: List<any>): void;
    public onMiddlewareReady(): void;
    public onError(param0: number, param1: string): void;
}
