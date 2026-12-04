import OnProgressUpdateResult from '../../../../uts/sdk/modules/DCloudUniNetwork/OnProgressUpdateResult';
import Looper from '../../../../android/os/Looper';
import Class from '../../../../java/lang/Class';
import NetworkUploadFileListener from '../../../../uts/sdk/modules/DCloudUniNetwork/NetworkUploadFileListener';
import UploadFileOptions from '../../../../uts/sdk/modules/DCloudUniNetwork/UploadFileOptions';
import ArrayList from '../../../../java/util/ArrayList';
export default class UploadNetworkListener implements NetworkUploadFileListener {
    public static class: Class<UploadNetworkListener>;
    public constructor(param0: UploadFileOptions);
    public onComplete(param0: io.dcloud.uts.UTSJSONObject): void;
    public onProgress(param0: OnProgressUpdateResult): void;
    public getProgressListeners(): ArrayList<any>;
    public setProgressListeners(param0: ArrayList<any>): void;
}
