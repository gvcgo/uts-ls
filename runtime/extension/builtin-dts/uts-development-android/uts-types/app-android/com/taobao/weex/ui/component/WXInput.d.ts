import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import Class from '../../../../../java/lang/Class';
import AbstractEditComponent from '../../../../../com/taobao/weex/ui/component/AbstractEditComponent';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import WXEditText from '../../../../../com/taobao/weex/ui/view/WXEditText';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
export default class WXInput extends AbstractEditComponent {
    public static class: Class<WXInput>;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: boolean, param3: BasicComponentData<any>);
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: string, param3: boolean, param4: BasicComponentData<any>);
    protected appleStyleAfterCreated(param0: WXEditText): void;
}
