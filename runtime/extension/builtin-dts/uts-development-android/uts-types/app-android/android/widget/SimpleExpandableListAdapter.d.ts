import Context from '../../android/content/Context';
import BaseExpandableListAdapter from '../../android/widget/BaseExpandableListAdapter';
import ViewGroup from '../../android/view/ViewGroup';
import List from '../../java/util/List';
import View from '../../android/view/View';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class SimpleExpandableListAdapter extends BaseExpandableListAdapter {
    public static class: Class<SimpleExpandableListAdapter>;
    public constructor(param0: Context, param1: List<any>, param2: number, param3: string[], param4: number[], param5: List<any>, param6: number, param7: string[], param8: number[]);
    public constructor(param0: Context, param1: List<any>, param2: number, param3: number, param4: string[], param5: number[], param6: List<any>, param7: number, param8: string[], param9: number[]);
    public constructor(param0: Context, param1: List<any>, param2: number, param3: number, param4: string[], param5: number[], param6: List<any>, param7: number, param8: number, param9: string[], param10: number[]);
    public getChildId(param0: number, param1: number): number;
    public getGroup(param0: number): Object;
    public getGroupView(param0: number, param1: boolean, param2: View, param3: ViewGroup): View;
    public getChild(param0: number, param1: number): Object;
    public getChildrenCount(param0: number): number;
    public getGroupCount(): number;
    public isChildSelectable(param0: number, param1: number): boolean;
    public getGroupId(param0: number): number;
    public getChildView(param0: number, param1: number, param2: boolean, param3: View, param4: ViewGroup): View;
    public newGroupView(param0: boolean, param1: ViewGroup): View;
    public newChildView(param0: boolean, param1: ViewGroup): View;
    public hasStableIds(): boolean;
}
