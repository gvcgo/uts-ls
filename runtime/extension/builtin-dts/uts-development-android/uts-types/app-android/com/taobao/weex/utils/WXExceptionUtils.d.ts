import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import WXErrorCode from '../../../../com/taobao/weex/common/WXErrorCode';
import Map from '../../../../java/util/Map';
import Set from '../../../../java/util/Set';
import Class from '../../../../java/lang/Class';
export default class WXExceptionUtils {
    public static class: Class<WXExceptionUtils>;
    public static degradeUrl: string;
    public constructor();
    public static commitCriticalExceptionRT(param0: string, param1: WXErrorCode, param2: string, param3: string, param4: Map<any, any>): void;
    public static commitCriticalExceptionWithDefaultUrl(param0: string, param1: string, param2: WXErrorCode, param3: string, param4: string, param5: Map<any, any>): void;
}
