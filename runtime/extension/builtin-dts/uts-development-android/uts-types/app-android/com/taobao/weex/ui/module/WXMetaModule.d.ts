import WXModule from '../../../../../com/taobao/weex/common/WXModule';
import Class from '../../../../../java/lang/Class';
import JSCallback from '../../../../../com/taobao/weex/bridge/JSCallback';
export default class WXMetaModule extends WXModule {
    public static class: Class<WXMetaModule>;
    public static WIDTH: string;
    public static DEVICE_WIDTH: string;
    public constructor();
    public getPageInfo(param0: JSCallback): void;
    public getViewPort(): number;
    public setViewport(param0: string): void;
    public openLog(param0: string): void;
}
