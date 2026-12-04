import Map from '../../../../java/util/Map';
import ConcurrentHashMap from '../../../../java/util/concurrent/ConcurrentHashMap';
import Class from '../../../../java/lang/Class';
import WXJSService from '../../../../com/taobao/weex/common/WXJSService';
export default class WXServiceManager {
    public static class: Class<WXServiceManager>;
    public constructor();
    public static reload(): void;
    public static registerService(param0: string, param1: string, param2: Map<any, any>): boolean;
    public static unRegisterService(param0: string): boolean;
    public static execAllCacheJsService(): void;
    public static getService(param0: string): WXJSService;
}
