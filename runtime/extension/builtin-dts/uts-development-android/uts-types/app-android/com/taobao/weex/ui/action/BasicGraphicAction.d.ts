import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import IExecutable from '../../../../../com/taobao/weex/ui/action/IExecutable';
import Class from '../../../../../java/lang/Class';
import Runnable from '../../../../../java/lang/Runnable';
export default class BasicGraphicAction implements IExecutable, Runnable {
    public static class: Class<BasicGraphicAction>;
    public mActionType: number;
    public mIsRunByBatch: boolean;
    public static ActionTypeBatchBegin: number;
    public static ActionTypeNormal: number;
    public static ActionTypeBatchEnd: number;
    public constructor(param0: WXSDKInstance, param1: string);
    public run(): void;
    public getWXSDKIntance(): WXSDKInstance;
    public getRef(): string;
    public getPageId(): string;
    public executeActionOnRender(): void;
}
