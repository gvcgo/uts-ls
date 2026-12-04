import Destroyable from '../../../../com/taobao/weex/common/Destroyable';
import WXModule from '../../../../com/taobao/weex/common/WXModule';
import ModuleReceive from '../../../../com/taobao/weex/common/WXCompatModule/ModuleReceive';
import Intent from '../../../../android/content/Intent';
import Class from '../../../../java/lang/Class';
export default class WXCompatModule extends WXModule implements Destroyable {
    public static class: Class<WXCompatModule>;
    public constructor();
    public destroy(): void;
    public onActivityResult(param0: number, param1: number, param2: Intent): void;
    public onRequestPermissionsResult(param0: number, param1: string[], param2: number[]): void;
}
