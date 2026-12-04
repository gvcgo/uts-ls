import Context from '../../../../../android/content/Context';
import List from '../../../../../java/util/List';
import TextView from '../../../../../android/widget/TextView';
import Map from '../../../../../java/util/Map';
import WXModule from '../../../../../com/taobao/weex/common/WXModule';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import JSCallback from '../../../../../com/taobao/weex/bridge/JSCallback';
export default class WXPickersModule extends WXModule {
    public static class: Class<WXPickersModule>;
    public constructor();
    public pickTime(param0: Map<any, any>, param1: JSCallback): void;
    public pick(param0: Map<any, any>, param1: JSCallback): void;
    public pickDate(param0: Map<any, any>, param1: JSCallback): void;
}
