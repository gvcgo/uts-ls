import OnProgressDownloadResult from '../../../../uts/sdk/modules/DCloudUniNetwork/OnProgressDownloadResult';
import Class from '../../../../java/lang/Class';
import ArrayList from '../../../../java/util/ArrayList';
export default interface NetworkDownloadFileListener {
    onProgress(param0: OnProgressDownloadResult): void;
    onComplete(param0: io.dcloud.uts.UTSJSONObject): void;
    getProgressListeners(): ArrayList<any>;
    setProgressListeners(param0: ArrayList<any>): void;
}
