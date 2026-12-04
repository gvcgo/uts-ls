import WXJSExceptionInfo from '../../../../com/taobao/weex/common/WXJSExceptionInfo';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import WXComponent from '../../../../com/taobao/weex/ui/component/WXComponent';
export default class WXAnalyzerDataTransfer {
    public static class: Class<WXAnalyzerDataTransfer>;
    public static INTERACTION_TAG: string;
    public static isOpenPerformance: boolean;
    public constructor();
    public static transferError(param0: WXJSExceptionInfo, param1: string): void;
    public static isInteractionLogOpen(): boolean;
    public static transferInteractionInfo(param0: WXComponent<any>): void;
    public static switchInteractionLog(param0: boolean): void;
    public static transferPerformance(param0: string, param1: string, param2: string, param3: Object): void;
}
