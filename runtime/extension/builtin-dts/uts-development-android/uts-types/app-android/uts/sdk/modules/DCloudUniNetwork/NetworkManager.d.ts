import RequestOptions from '../../../../uts/sdk/modules/DCloudUniNetwork/RequestOptions';
import DownloadFileOptions from '../../../../uts/sdk/modules/DCloudUniNetwork/DownloadFileOptions';
import UploadFileOptions from '../../../../uts/sdk/modules/DCloudUniNetwork/UploadFileOptions';
import Companion from '../../../../uts/sdk/modules/DCloudUniNetwork/NetworkManager/Companion';
import RequestTask from '../../../../uts/sdk/modules/DCloudUniNetwork/RequestTask';
import UploadTask from '../../../../uts/sdk/modules/DCloudUniNetwork/UploadTask';
import Class from '../../../../java/lang/Class';
import DownloadTask from '../../../../uts/sdk/modules/DCloudUniNetwork/DownloadTask';
import NetworkRequestListener from '../../../../uts/sdk/modules/DCloudUniNetwork/NetworkRequestListener';
import NetworkUploadFileListener from '../../../../uts/sdk/modules/DCloudUniNetwork/NetworkUploadFileListener';
import ExecutorService from '../../../../java/util/concurrent/ExecutorService';
import NetworkDownloadFileListener from '../../../../uts/sdk/modules/DCloudUniNetwork/NetworkDownloadFileListener';
export default class NetworkManager {
    public static class: Class<NetworkManager>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor();
    public createRequestClient(param0: RequestOptions): okhttp3.OkHttpClient;
    public downloadFile(param0: DownloadFileOptions, param1: NetworkDownloadFileListener): DownloadTask | undefined;
    public createRequest(param0: RequestOptions, param1: NetworkRequestListener): okhttp3.Request | undefined;
    public request(param0: RequestOptions, param1: NetworkRequestListener): RequestTask | undefined;
    public uploadFile(param0: UploadFileOptions, param1: NetworkUploadFileListener): UploadTask | undefined;
}
