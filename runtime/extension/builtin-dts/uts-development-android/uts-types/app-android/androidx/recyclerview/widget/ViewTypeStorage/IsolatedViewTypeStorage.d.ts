import SparseArray from '../../../../android/util/SparseArray';
import Class from '../../../../java/lang/Class';
import ViewTypeStorage from '../../../../androidx/recyclerview/widget/ViewTypeStorage';
import NestedAdapterWrapper from '../../../../androidx/recyclerview/widget/NestedAdapterWrapper';
import ViewTypeLookup from '../../../../androidx/recyclerview/widget/ViewTypeStorage/ViewTypeLookup';
export default class IsolatedViewTypeStorage implements ViewTypeStorage {
    public static class: Class<IsolatedViewTypeStorage>;
    public mGlobalTypeToWrapper: SparseArray<any>;
    public mNextViewType: number;
    public constructor();
    public createViewTypeWrapper(param0: NestedAdapterWrapper): ViewTypeLookup;
    public removeWrapper(param0: NestedAdapterWrapper): void;
    public getWrapperForGlobalType(param0: number): NestedAdapterWrapper;
    public obtainViewType(param0: NestedAdapterWrapper): number;
}
