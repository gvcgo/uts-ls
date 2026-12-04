import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import AbstractEditComponent from '../../../../../com/taobao/weex/ui/component/AbstractEditComponent';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import WXEditText from '../../../../../com/taobao/weex/ui/view/WXEditText';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class Textarea extends AbstractEditComponent {
    public static class: Class<Textarea>;
    public static DEFAULT_ROWS: number;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: boolean, param3: BasicComponentData<any>);
    protected getMeasureHeight(): number;
    protected setProperty(param0: string, param1: Object): boolean;
    protected getVerticalGravity(): number;
    protected onHostViewInitialized(param0: View): void;
    protected appleStyleAfterCreated(param0: WXEditText): void;
    protected onHostViewInitialized(param0: WXEditText): void;
    protected updateStyleAndAttrs(): void;
    public setRows(param0: number): void;
}
