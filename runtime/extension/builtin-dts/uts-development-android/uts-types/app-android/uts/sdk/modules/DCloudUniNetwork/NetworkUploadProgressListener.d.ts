import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
import NetworkUploadFileListener from '../../../../uts/sdk/modules/DCloudUniNetwork/NetworkUploadFileListener';
import UploadProgressListener from '../../../../uts/sdk/modules/DCloudUniNetwork/UploadProgressListener';
export default class NetworkUploadProgressListener implements UploadProgressListener {
    public static class: Class<NetworkUploadProgressListener>;
    public constructor(param0: NetworkUploadFileListener);
    public onProgress(param0: Number, param1: Number): void;
}
