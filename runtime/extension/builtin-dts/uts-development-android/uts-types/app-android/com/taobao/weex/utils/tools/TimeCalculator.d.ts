import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import LogDetail from '../../../../../com/taobao/weex/utils/tools/LogDetail';
import Class from '../../../../../java/lang/Class';
import CopyOnWriteArrayList from '../../../../../java/util/concurrent/CopyOnWriteArrayList';
export default class TimeCalculator {
    public static class: Class<TimeCalculator>;
    public static TIMELINE_TAG: string;
    public static PLATFORM_ANDROID: string;
    public constructor(param0: WXSDKInstance);
    public println(): void;
    public createLogDetail(param0: string): LogDetail;
    public addLog(param0: LogDetail): void;
}
