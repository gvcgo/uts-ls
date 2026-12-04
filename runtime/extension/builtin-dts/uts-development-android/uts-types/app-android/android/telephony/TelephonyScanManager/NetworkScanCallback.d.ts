import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
export default class NetworkScanCallback {
    public static class: Class<NetworkScanCallback>;
    public constructor();
    public onResults(param0: List<any>): void;
    public onError(param0: number): void;
    public onComplete(): void;
}
