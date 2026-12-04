import WXModule from '../../../../../com/taobao/weex/common/WXModule';
import Class from '../../../../../java/lang/Class';
import JSCallback from '../../../../../com/taobao/weex/bridge/JSCallback';
export default class ConsoleLogModule extends WXModule {
    public static class: Class<ConsoleLogModule>;
    public constructor();
    public switchLogLevel(param0: string, param1: JSCallback): void;
    public setPerfMode(param0: string): void;
}
