import LongSparseArray from '../../../androidx/collection/LongSparseArray';
import ViewHolder from '../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../java/lang/Class';
import ProcessCallback from '../../../androidx/recyclerview/widget/ViewInfoStore/ProcessCallback';
import SimpleArrayMap from '../../../androidx/collection/SimpleArrayMap';
import ItemHolderInfo from '../../../androidx/recyclerview/widget/RecyclerView/ItemAnimator/ItemHolderInfo';
export default class ViewInfoStore {
    public static class: Class<ViewInfoStore>;
    public mLayoutHolderMap: SimpleArrayMap<any, any>;
    public mOldChangedHolders: LongSparseArray<any>;
    public constructor();
    public addToAppearedInPreLayoutHolders(param0: ViewHolder, param1: ItemHolderInfo): void;
    public popFromPostLayout(param0: ViewHolder): ItemHolderInfo;
    public popFromPreLayout(param0: ViewHolder): ItemHolderInfo;
    public getFromOldChangeHolders(param0: number): ViewHolder;
    public onDetach(): void;
    public addToPreLayout(param0: ViewHolder, param1: ItemHolderInfo): void;
    public isInPreLayout(param0: ViewHolder): boolean;
    public addToOldChangeHolders(param0: number, param1: ViewHolder): void;
    public removeFromDisappearedInLayout(param0: ViewHolder): void;
    public addToDisappearedInLayout(param0: ViewHolder): void;
    public onViewDetached(param0: ViewHolder): void;
    public clear(): void;
    public isDisappearing(param0: ViewHolder): boolean;
    public removeViewHolder(param0: ViewHolder): void;
    public process(param0: ProcessCallback): void;
    public addToPostLayout(param0: ViewHolder, param1: ItemHolderInfo): void;
}
