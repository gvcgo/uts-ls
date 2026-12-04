import FileInformation from '../../../../uts/sdk/modules/DCloudUniNetwork/FileInformation';
import Companion from '../../../../uts/sdk/modules/DCloudUniNetwork/UploadController/Companion';
import UploadFileOptions from '../../../../uts/sdk/modules/DCloudUniNetwork/UploadFileOptions';
import UploadTask from '../../../../uts/sdk/modules/DCloudUniNetwork/UploadTask';
import Class from '../../../../java/lang/Class';
import NetworkUploadFileListener from '../../../../uts/sdk/modules/DCloudUniNetwork/NetworkUploadFileListener';
import ExecutorService from '../../../../java/util/concurrent/ExecutorService';
export default class UploadController {
    public static class: Class<UploadController>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor();
    public uploadFile(param0: UploadFileOptions, param1: NetworkUploadFileListener): UploadTask | undefined;
}
