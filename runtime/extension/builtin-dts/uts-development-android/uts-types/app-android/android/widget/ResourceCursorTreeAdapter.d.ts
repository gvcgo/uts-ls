import Context from '../../android/content/Context';
import CursorTreeAdapter from '../../android/widget/CursorTreeAdapter';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import ViewGroup from '../../android/view/ViewGroup';
import Cursor from '../../android/database/Cursor';
export default class ResourceCursorTreeAdapter extends CursorTreeAdapter {
    public static class: Class<ResourceCursorTreeAdapter>;
    public constructor(param0: Context, param1: Cursor, param2: number, param3: number, param4: number);
    public constructor(param0: Context, param1: Cursor, param2: number, param3: number);
    public constructor(param0: Context, param1: Cursor, param2: number, param3: number, param4: number, param5: number);
    public newChildView(param0: Context, param1: Cursor, param2: boolean, param3: ViewGroup): View;
    public newGroupView(param0: Context, param1: Cursor, param2: boolean, param3: ViewGroup): View;
}
