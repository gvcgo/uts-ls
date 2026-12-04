import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
import UploadTask from '../../../../uts/sdk/modules/DCloudUniNetwork/UploadTask';
import NetworkUploadFileListener from '../../../../uts/sdk/modules/DCloudUniNetwork/NetworkUploadFileListener';
export default class NetworkUploadTaskImpl implements UploadTask {
    public static class: Class<NetworkUploadTaskImpl>;
    public constructor(param0: okhttp3.Call, param1: NetworkUploadFileListener);
    public onProgressUpdate(param0: Function1<any>): void;
    public abort(): void;
}
