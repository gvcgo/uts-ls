import Map from '../../../java/util/Map';
import WXModule from '../../../com/taobao/weex/common/WXModule';
import Class from '../../../java/lang/Class';
export default class WXGlobalEventModule extends WXModule {
    public static class: Class<WXGlobalEventModule>;
    public constructor();
    public addEventListener(param0: string, param1: string): void;
    public removeEventListener(param0: string, param1: string): void;
    public addEventListener(param0: string, param1: string, param2: Map<any, any>): void;
    public removeEventListener(param0: string): void;
}
