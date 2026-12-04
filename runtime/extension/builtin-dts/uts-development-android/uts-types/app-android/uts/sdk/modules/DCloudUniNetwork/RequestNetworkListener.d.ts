import RequestOptions from '../../../../uts/sdk/modules/DCloudUniNetwork/RequestOptions';
import Looper from '../../../../android/os/Looper';
import Map from '../../../../java/util/Map';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
import NetworkRequestListener from '../../../../uts/sdk/modules/DCloudUniNetwork/NetworkRequestListener';
export default class RequestNetworkListener extends NetworkRequestListener {
    public static class: Class<RequestNetworkListener>;
    public constructor(param0: RequestOptions);
    public onComplete(param0: io.dcloud.uts.UTSJSONObject): void;
    public onStart(): void;
    public onProgress(param0: Number): void;
    public onHeadersReceived(param0: Number, param1: Map<any, any>): void;
}
