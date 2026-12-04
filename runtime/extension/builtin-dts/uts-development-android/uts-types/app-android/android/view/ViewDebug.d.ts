import { RecyclerTraceType } from '../../android/view/ViewDebug/RecyclerTraceType';
import IntToString from '../../android/view/ViewDebug/IntToString';
import { HierarchyTraceType } from '../../android/view/ViewDebug/HierarchyTraceType';
import CapturedViewProperty from '../../android/view/ViewDebug/CapturedViewProperty';
import View from '../../android/view/View';
import Object from '../../java/lang/Object';
import ExportedProperty from '../../android/view/ViewDebug/ExportedProperty';
import Class from '../../java/lang/Class';
import FlagToString from '../../android/view/ViewDebug/FlagToString';
export default class ViewDebug {
    public static class: Class<ViewDebug>;
    public static TRACE_RECYCLER: boolean;
    public static TRACE_HIERARCHY: boolean;
    static IntToString: typeof IntToString;
    static FlagToString: typeof FlagToString;
    static CapturedViewProperty: typeof CapturedViewProperty;
    static HierarchyTraceType: typeof HierarchyTraceType;
    static RecyclerTraceType: typeof RecyclerTraceType;
    static ExportedProperty: typeof ExportedProperty;
    public constructor();
    public static startHierarchyTracing(param0: string, param1: View): void;
    public static trace(param0: View, param1: HierarchyTraceType): void;
    public static dumpCapturedView(param0: string, param1: Object): void;
    public static startRecyclerTracing(param0: string, param1: View): void;
    public static stopRecyclerTracing(): void;
    public static stopHierarchyTracing(): void;
    public static trace(param0: View, param1: RecyclerTraceType, param2: number[]): void;
}
