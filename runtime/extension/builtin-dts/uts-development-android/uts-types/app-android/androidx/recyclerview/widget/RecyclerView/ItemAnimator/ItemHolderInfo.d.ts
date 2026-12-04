import ViewHolder from '../../../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../../../java/lang/Class';
export default class ItemHolderInfo {
    public static class: Class<ItemHolderInfo>;
    public changeFlags: number;
    public top: number;
    public right: number;
    public bottom: number;
    public left: number;
    public constructor();
    public setFrom(param0: ViewHolder, param1: number): ItemHolderInfo;
    public setFrom(param0: ViewHolder): ItemHolderInfo;
}
