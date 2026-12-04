import Context from '../../../../../android/content/Context';
import AtomicReference from '../../../../../java/util/concurrent/atomic/AtomicReference';
import ViewGroup from '../../../../../android/view/ViewGroup';
import List from '../../../../../java/util/List';
import RelativeLayout from '../../../../../android/widget/RelativeLayout';
import Class from '../../../../../java/lang/Class';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class ConfirmBar {
    public static class: Class<ConfirmBar>;
    public constructor();
    public createConfirmBar(param0: Context, param1: io.dcloud.common.DHInterface.IApp): void;
    public addComponent(param0: WXComponent<any>): void;
    public removeComponent(param0: WXComponent<any>): void;
    public static getInstance(): ConfirmBar;
}
