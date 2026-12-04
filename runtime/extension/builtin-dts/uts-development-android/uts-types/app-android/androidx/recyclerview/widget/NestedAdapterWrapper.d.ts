import Adapter from '../../../androidx/recyclerview/widget/RecyclerView/Adapter';
import ViewTypeStorage from '../../../androidx/recyclerview/widget/ViewTypeStorage';
import AdapterDataObserver from '../../../androidx/recyclerview/widget/RecyclerView/AdapterDataObserver';
import ViewGroup from '../../../android/view/ViewGroup';
import StableIdLookup from '../../../androidx/recyclerview/widget/StableIdStorage/StableIdLookup';
import Callback from '../../../androidx/recyclerview/widget/NestedAdapterWrapper/Callback';
import ViewHolder from '../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../java/lang/Class';
import ViewTypeLookup from '../../../androidx/recyclerview/widget/ViewTypeStorage/ViewTypeLookup';
export default class NestedAdapterWrapper {
    public static class: Class<NestedAdapterWrapper>;
    public mCachedItemCount: number;
    public adapter: Adapter<any>;
    public mCallback: Callback;
    public constructor(param0: Adapter<any>, param1: Callback, param2: ViewTypeStorage, param3: StableIdLookup);
    public onCreateViewHolder(param0: ViewGroup, param1: number): ViewHolder;
    public getItemId(param0: number): number;
    public dispose(): void;
    public onBindViewHolder(param0: ViewHolder, param1: number): void;
    public getCachedItemCount(): number;
    public getItemViewType(param0: number): number;
}
