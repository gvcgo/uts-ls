import BoxShadowHost from '../../../../../com/taobao/weex/ui/component/WXVContainer/BoxShadowHost';
import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
export default class WXVContainer<T> extends io.dcloud.feature.uniapp.ui.component.AbsVContainer {
    public static class: Class<WXVContainer<any>>;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: boolean, param3: BasicComponentData<any>);
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: BasicComponentData<any>);
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: string, param3: boolean, param4: BasicComponentData<any>);
    protected getChildrenLayoutTopOffset(): number;
    public removeBoxShadowHost(): void;
    public getBoxShadowHost(param0: boolean): View;
}
