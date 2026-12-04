import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import Class from '../../../../../java/lang/Class';
import BasicGraphicAction from '../../../../../com/taobao/weex/ui/action/BasicGraphicAction';
import JSCallback from '../../../../../com/taobao/weex/bridge/JSCallback';
export default class ActionGetLayoutDirection extends BasicGraphicAction {
    public static class: Class<ActionGetLayoutDirection>;
    public constructor(param0: WXSDKInstance, param1: string, param2: string);
    public executeAction(): void;
}
