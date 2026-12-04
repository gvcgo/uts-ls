import Context from '../../../../../android/content/Context';
import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import WXCircleIndicator from '../../../../../com/taobao/weex/ui/view/WXCircleIndicator';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class WXIndicator extends WXComponent {
    public static class: Class<WXIndicator>;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: boolean, param3: BasicComponentData<any>);
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: string, param3: boolean, param4: BasicComponentData<any>);
    public setItemSelectedColor(param0: string): void;
    protected setProperty(param0: string, param1: Object): boolean;
    protected setHostLayoutParams(param0: WXCircleIndicator, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number): void;
    protected onHostViewInitialized(param0: WXCircleIndicator): void;
    protected initComponentHostView(param0: Context): WXCircleIndicator;
    public setItemColor(param0: string): void;
    protected setHostLayoutParams(param0: View, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number): void;
    public setShowIndicators(param0: boolean): void;
    protected onHostViewInitialized(param0: View): void;
    public setItemSize(param0: number): void;
    protected initComponentHostView(param0: Context): View;
}
