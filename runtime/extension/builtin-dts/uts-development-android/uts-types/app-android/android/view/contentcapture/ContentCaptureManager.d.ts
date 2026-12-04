import DataShareWriteAdapter from '../../../android/view/contentcapture/DataShareWriteAdapter';
import Executor from '../../../java/util/concurrent/Executor';
import ComponentName from '../../../android/content/ComponentName';
import DataRemovalRequest from '../../../android/view/contentcapture/DataRemovalRequest';
import DataShareRequest from '../../../android/view/contentcapture/DataShareRequest';
import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
export default class ContentCaptureManager {
    public static class: Class<ContentCaptureManager>;
    public static DATA_SHARE_ERROR_UNKNOWN: number;
    public static DATA_SHARE_ERROR_CONCURRENT_REQUEST: number;
    public static DATA_SHARE_ERROR_TIMEOUT_INTERRUPTED: number;
    public constructor();
    public getServiceComponentName(): ComponentName;
    public removeData(param0: DataRemovalRequest): void;
    public isContentCaptureEnabled(): boolean;
    public getContentCaptureConditions(): Set<any>;
    public setContentCaptureEnabled(param0: boolean): void;
    public shareData(param0: DataShareRequest, param1: Executor, param2: DataShareWriteAdapter): void;
}
