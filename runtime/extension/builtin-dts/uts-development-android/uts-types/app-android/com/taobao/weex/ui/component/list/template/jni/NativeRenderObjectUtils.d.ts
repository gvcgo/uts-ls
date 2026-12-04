import Class from '../../../../../../../../java/lang/Class';
import WXComponent from '../../../../../../../../com/taobao/weex/ui/component/WXComponent';
export default class NativeRenderObjectUtils {
    public static class: Class<NativeRenderObjectUtils>;
    public constructor();
    public static nativeRenderObjectGetChild(param0: number, param1: number): number;
    public static nativeRenderObjectUpdateComponent(param0: number, param1: WXComponent<any>): void;
    public static nativeUpdateRenderObjectStyle(param0: number, param1: string, param2: string): void;
    public static nativeRenderObjectChildCount(param0: number): number;
    public static nativeRenderObjectChildWaste(param0: number, param1: boolean): void;
    public static nativeUpdateRenderObjectAttr(param0: number, param1: string, param2: string): void;
    public static nativeCopyRenderObject(param0: number): number;
    public static nativeAddChildRenderObject(param0: number, param1: number): void;
    public static nativeLayoutRenderObject(param0: number, param1: number, param2: number): number;
    public static nativeRenderObjectGetLayoutDirectionFromPathNode(param0: number): number;
    public static updateComponentSize(param0: WXComponent<any>, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number): void;
    public static nativeGetRenderObject(param0: string, param1: string): number;
    public static nativeRenderObjectHasNewLayout(param0: number): boolean;
}
