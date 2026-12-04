import Map from '../../../../java/util/Map';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class NetworkRequestListener {
    public static class: Class<NetworkRequestListener>;
    public constructor();
    public onComplete(param0: io.dcloud.uts.UTSJSONObject): void;
    public onStart(): void;
    public onProgress(param0: Number): void;
    public onHeadersReceived(param0: Number, param1: Map<any, any>): void;
}
