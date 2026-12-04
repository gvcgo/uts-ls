import Context from '../../android/content/Context';
import CharSequence from '../../java/lang/CharSequence';
import ImageView from '../../android/widget/ImageView';
import CursorToStringConverter from '../../android/widget/SimpleCursorAdapter/CursorToStringConverter';
import TextView from '../../android/widget/TextView';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import ViewBinder from '../../android/widget/SimpleCursorAdapter/ViewBinder';
import ResourceCursorAdapter from '../../android/widget/ResourceCursorAdapter';
import Cursor from '../../android/database/Cursor';
export default class SimpleCursorAdapter extends ResourceCursorAdapter {
    public static class: Class<SimpleCursorAdapter>;
    static ViewBinder: typeof ViewBinder;
    static CursorToStringConverter: typeof CursorToStringConverter;
    public constructor(param0: Context, param1: number, param2: Cursor, param3: string[], param4: number[]);
    public constructor(param0: Context, param1: number, param2: Cursor, param3: string[], param4: number[], param5: number);
    public setCursorToStringConverter(param0: CursorToStringConverter): void;
    public changeCursorAndColumns(param0: Cursor, param1: string[], param2: number[]): void;
    public setViewBinder(param0: ViewBinder): void;
    public getViewBinder(): ViewBinder;
    public bindView(param0: View, param1: Context, param2: Cursor): void;
    public setViewImage(param0: ImageView, param1: string): void;
    public swapCursor(param0: Cursor): Cursor;
    public getStringConversionColumn(): number;
    public convertToString(param0: Cursor): CharSequence;
    public getCursorToStringConverter(): CursorToStringConverter;
    public setViewText(param0: TextView, param1: string): void;
    public setStringConversionColumn(param0: number): void;
}
