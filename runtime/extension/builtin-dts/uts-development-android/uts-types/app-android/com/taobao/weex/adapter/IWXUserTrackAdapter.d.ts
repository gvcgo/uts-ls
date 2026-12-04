import Context from '../../../../android/content/Context';
import Map from '../../../../java/util/Map';
import WXPerformance from '../../../../com/taobao/weex/common/WXPerformance';
import Class from '../../../../java/lang/Class';
export default interface IWXUserTrackAdapter {
    static DOM_MODULE: string;
    static INVOKE_MODULE: string;
    static JS_DOWNLOAD: string;
    static MONITOR_ERROR_CODE: string;
    static MONITOR_ERROR_MSG: string;
    static STREAM_MODULE: string;
    static JS_BRIDGE: string;
    static JS_FRAMEWORK: string;
    static MONITOR_ARG: string;
    static LOAD: string;
    static COUNTER: string;
    static INIT_FRAMEWORK: string;
    static MODULE_NAME: string;
    commit(param0: Context, param1: string, param2: string, param3: WXPerformance, param4: Map<any, any>): void;
}
