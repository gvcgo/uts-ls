import Context from '../../../../../android/content/Context';
import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import OnCheckedChangeListener from '../../../../../android/widget/CompoundButton/OnCheckedChangeListener';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
import WXSwitchView from '../../../../../com/taobao/weex/ui/view/WXSwitchView';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class WXSwitch extends WXComponent {
    public static class: Class<WXSwitch>;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: boolean, param3: BasicComponentData<any>);
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: string, param3: boolean, param4: BasicComponentData<any>);
    protected initComponentHostView(param0: Context): WXSwitchView;
    protected setProperty(param0: string, param1: Object): boolean;
    protected removeEventFromView(param0: string): void;
    public setChecked(param0: boolean): void;
    protected initComponentHostView(param0: Context): View;
    public addEvent(param0: string): void;
}
