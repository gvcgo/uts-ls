import OnProgressDownloadResult from '../../../../uts/sdk/modules/DCloudUniNetwork/OnProgressDownloadResult';
import Looper from '../../../../android/os/Looper';
import DownloadFileOptions from '../../../../uts/sdk/modules/DCloudUniNetwork/DownloadFileOptions';
import Class from '../../../../java/lang/Class';
import NetworkDownloadFileListener from '../../../../uts/sdk/modules/DCloudUniNetwork/NetworkDownloadFileListener';
import ArrayList from '../../../../java/util/ArrayList';
export default class DownloadNetworkListener implements NetworkDownloadFileListener {
    public static class: Class<DownloadNetworkListener>;
    public constructor(param0: DownloadFileOptions);
    public onProgress(param0: OnProgressDownloadResult): void;
    public onComplete(param0: io.dcloud.uts.UTSJSONObject): void;
    public getProgressListeners(): ArrayList<any>;
    public setProgressListeners(param0: ArrayList<any>): void;
}
