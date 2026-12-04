import View from '../../android/view/View';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import DataSetObserver from '../../android/database/DataSetObserver';
import ViewGroup from '../../android/view/ViewGroup';
export default interface ExpandableListAdapter {
    areAllItemsEnabled(): boolean;
    getChildId(param0: number, param1: number): number;
    getGroup(param0: number): Object;
    getGroupView(param0: number, param1: boolean, param2: View, param3: ViewGroup): View;
    onGroupCollapsed(param0: number): void;
    getChild(param0: number, param1: number): Object;
    unregisterDataSetObserver(param0: DataSetObserver): void;
    isEmpty(): boolean;
    onGroupExpanded(param0: number): void;
    getChildrenCount(param0: number): number;
    getGroupCount(): number;
    isChildSelectable(param0: number, param1: number): boolean;
    getGroupId(param0: number): number;
    registerDataSetObserver(param0: DataSetObserver): void;
    getCombinedChildId(param0: number, param1: number): number;
    getChildView(param0: number, param1: number, param2: boolean, param3: View, param4: ViewGroup): View;
    getCombinedGroupId(param0: number): number;
    hasStableIds(): boolean;
}
