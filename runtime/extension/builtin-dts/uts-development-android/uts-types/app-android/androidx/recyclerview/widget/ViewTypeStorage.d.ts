import Class from '../../../java/lang/Class';
import NestedAdapterWrapper from '../../../androidx/recyclerview/widget/NestedAdapterWrapper';
import ViewTypeLookup from '../../../androidx/recyclerview/widget/ViewTypeStorage/ViewTypeLookup';
import SharedIdRangeViewTypeStorage from '../../../androidx/recyclerview/widget/ViewTypeStorage/SharedIdRangeViewTypeStorage';
import IsolatedViewTypeStorage from '../../../androidx/recyclerview/widget/ViewTypeStorage/IsolatedViewTypeStorage';
export default interface ViewTypeStorage {
    static SharedIdRangeViewTypeStorage: typeof SharedIdRangeViewTypeStorage;
    static ViewTypeLookup: typeof ViewTypeLookup;
    static IsolatedViewTypeStorage: typeof IsolatedViewTypeStorage;
    createViewTypeWrapper(param0: NestedAdapterWrapper): ViewTypeLookup;
    getWrapperForGlobalType(param0: number): NestedAdapterWrapper;
}
