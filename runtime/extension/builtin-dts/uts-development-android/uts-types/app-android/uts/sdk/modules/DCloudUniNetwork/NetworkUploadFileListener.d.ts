import OnProgressUpdateResult from '../../../../uts/sdk/modules/DCloudUniNetwork/OnProgressUpdateResult';
import Class from '../../../../java/lang/Class';
import ArrayList from '../../../../java/util/ArrayList';
export default interface NetworkUploadFileListener {
    onComplete(param0: io.dcloud.uts.UTSJSONObject): void;
    onProgress(param0: OnProgressUpdateResult): void;
    getProgressListeners(): ArrayList<any>;
    setProgressListeners(param0: ArrayList<any>): void;
}
