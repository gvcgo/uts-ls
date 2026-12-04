import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import Class from '../../../../../java/lang/Class';
import WXCell from '../../../../../com/taobao/weex/ui/component/list/WXCell';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
export default class WXHeader extends WXCell {
    public static class: Class<WXHeader>;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: boolean, param3: BasicComponentData<any>);
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: string, param3: boolean, param4: BasicComponentData<any>);
    public isLazy(): boolean;
    public canRecycled(): boolean;
}
