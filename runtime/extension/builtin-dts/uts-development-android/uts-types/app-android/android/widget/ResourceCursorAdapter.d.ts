import Context from '../../android/content/Context';
import CursorAdapter from '../../android/widget/CursorAdapter';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import Theme from '../../android/content/res/Resources/Theme';
import ViewGroup from '../../android/view/ViewGroup';
import Cursor from '../../android/database/Cursor';
export default class ResourceCursorAdapter extends CursorAdapter {
    public static class: Class<ResourceCursorAdapter>;
    public constructor(param0: Context, param1: number, param2: Cursor);
    public constructor(param0: Context, param1: number, param2: Cursor, param3: number);
    public constructor(param0: Context, param1: number, param2: Cursor, param3: boolean);
    public newView(param0: Context, param1: Cursor, param2: ViewGroup): View;
    public setDropDownViewResource(param0: number): void;
    public setViewResource(param0: number): void;
    public setDropDownViewTheme(param0: Theme): void;
    public newDropDownView(param0: Context, param1: Cursor, param2: ViewGroup): View;
}
