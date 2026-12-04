import ResourceCursorTreeAdapter from '../../android/widget/ResourceCursorTreeAdapter';
import Context from '../../android/content/Context';
import ImageView from '../../android/widget/ImageView';
import ViewBinder from '../../android/widget/SimpleCursorTreeAdapter/ViewBinder';
import TextView from '../../android/widget/TextView';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import Cursor from '../../android/database/Cursor';
export default class SimpleCursorTreeAdapter extends ResourceCursorTreeAdapter {
    public static class: Class<SimpleCursorTreeAdapter>;
    static ViewBinder: typeof ViewBinder;
    public constructor(param0: Context, param1: Cursor, param2: number, param3: number, param4: string[], param5: number[], param6: number, param7: number, param8: string[], param9: number[]);
    public constructor(param0: Context, param1: Cursor, param2: number, param3: string[], param4: number[], param5: number, param6: string[], param7: number[]);
    public constructor(param0: Context, param1: Cursor, param2: number, param3: number, param4: string[], param5: number[], param6: number, param7: string[], param8: number[]);
    protected bindChildView(param0: View, param1: Context, param2: Cursor, param3: boolean): void;
    public getViewBinder(): ViewBinder;
    public setViewText(param0: TextView, param1: string): void;
    protected bindGroupView(param0: View, param1: Context, param2: Cursor, param3: boolean): void;
    public setViewBinder(param0: ViewBinder): void;
    protected setViewImage(param0: ImageView, param1: string): void;
}
