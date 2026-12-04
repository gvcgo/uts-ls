import IOException from '../../../../java/io/IOException';
import Class from '../../../../java/lang/Class';
import NetworkUploadFileListener from '../../../../uts/sdk/modules/DCloudUniNetwork/NetworkUploadFileListener';
export default class SimpleUploadCallback implements okhttp3.Callback {
    public static class: Class<SimpleUploadCallback>;
    public constructor(param0: NetworkUploadFileListener);
    public onFailure(param0: okhttp3.Call, param1: IOException): void;
    public onResponse(param0: okhttp3.Call, param1: okhttp3.Response): void;
}
