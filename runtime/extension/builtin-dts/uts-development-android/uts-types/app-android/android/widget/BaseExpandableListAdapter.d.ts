import HeterogeneousExpandableList from '../../android/widget/HeterogeneousExpandableList';
import Class from '../../java/lang/Class';
import ExpandableListAdapter from '../../android/widget/ExpandableListAdapter';
import DataSetObserver from '../../android/database/DataSetObserver';
export default class BaseExpandableListAdapter implements ExpandableListAdapter, HeterogeneousExpandableList {
    public static class: Class<BaseExpandableListAdapter>;
    public constructor();
    public areAllItemsEnabled(): boolean;
    public notifyDataSetChanged(): void;
    public onGroupCollapsed(param0: number): void;
    public unregisterDataSetObserver(param0: DataSetObserver): void;
    public isEmpty(): boolean;
    public onGroupExpanded(param0: number): void;
    public notifyDataSetInvalidated(): void;
    public registerDataSetObserver(param0: DataSetObserver): void;
    public getChildTypeCount(): number;
    public getGroupType(param0: number): number;
    public getCombinedChildId(param0: number, param1: number): number;
    public getGroupTypeCount(): number;
    public getCombinedGroupId(param0: number): number;
    public getChildType(param0: number, param1: number): number;
}
