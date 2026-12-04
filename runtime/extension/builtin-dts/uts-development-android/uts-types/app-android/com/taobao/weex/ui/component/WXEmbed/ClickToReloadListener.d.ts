import WXSDKInstance from '../../../../../../com/taobao/weex/WXSDKInstance';
import OnNestedInstanceEventListener from '../../../../../../com/taobao/weex/ui/component/NestedContainer/OnNestedInstanceEventListener';
import NestedContainer from '../../../../../../com/taobao/weex/ui/component/NestedContainer';
import Class from '../../../../../../java/lang/Class';
export default class ClickToReloadListener implements OnNestedInstanceEventListener {
    public static class: Class<ClickToReloadListener>;
    public constructor();
    public onCreated(param0: NestedContainer, param1: WXSDKInstance): void;
    public transformUrl(param0: string): string;
    public onPreCreate(param0: NestedContainer, param1: string): boolean;
    public onException(param0: NestedContainer, param1: string, param2: string): void;
}
