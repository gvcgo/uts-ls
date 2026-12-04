import ContextMenuInfo from '../../../android/view/ContextMenu/ContextMenuInfo';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default class ExpandableListContextMenuInfo implements ContextMenuInfo {
    public static class: Class<ExpandableListContextMenuInfo>;
    public packedPosition: number;
    public id: number;
    public targetView: View;
    public constructor(param0: View, param1: number, param2: number);
}
