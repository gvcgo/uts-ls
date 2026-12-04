import Companion from '../../../../uts/sdk/modules/DCloudUniNetwork/DownloadController/Companion';
import DownloadFileOptions from '../../../../uts/sdk/modules/DCloudUniNetwork/DownloadFileOptions';
import Class from '../../../../java/lang/Class';
import DownloadTask from '../../../../uts/sdk/modules/DCloudUniNetwork/DownloadTask';
import NetworkDownloadFileListener from '../../../../uts/sdk/modules/DCloudUniNetwork/NetworkDownloadFileListener';
import ExecutorService from '../../../../java/util/concurrent/ExecutorService';
export default class DownloadController {
    public static class: Class<DownloadController>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor();
    public downloadFile(param0: DownloadFileOptions, param1: NetworkDownloadFileListener): DownloadTask | undefined;
}
