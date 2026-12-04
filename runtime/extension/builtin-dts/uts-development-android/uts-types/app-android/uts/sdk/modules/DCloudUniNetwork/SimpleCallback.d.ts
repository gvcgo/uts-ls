import IOException from '../../../../java/io/IOException';
import Class from '../../../../java/lang/Class';
import NetworkRequestListener from '../../../../uts/sdk/modules/DCloudUniNetwork/NetworkRequestListener';
import InputStream from '../../../../java/io/InputStream';
export default class SimpleCallback implements okhttp3.Callback {
    public static class: Class<SimpleCallback>;
    public constructor(param0: NetworkRequestListener);
    public onFailure(param0: okhttp3.Call, param1: IOException): void;
    public onResponse(param0: okhttp3.Call, param1: okhttp3.Response): void;
}
