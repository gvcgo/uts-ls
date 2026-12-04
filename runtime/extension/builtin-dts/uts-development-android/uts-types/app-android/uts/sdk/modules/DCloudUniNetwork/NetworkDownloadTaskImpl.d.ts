import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
import DownloadTask from '../../../../uts/sdk/modules/DCloudUniNetwork/DownloadTask';
import NetworkDownloadFileListener from '../../../../uts/sdk/modules/DCloudUniNetwork/NetworkDownloadFileListener';
export default class NetworkDownloadTaskImpl implements DownloadTask {
    public static class: Class<NetworkDownloadTaskImpl>;
    public constructor(param0: okhttp3.Call, param1: NetworkDownloadFileListener);
    public onProgressUpdate(param0: Function1<any>): void;
    public abort(): void;
}
