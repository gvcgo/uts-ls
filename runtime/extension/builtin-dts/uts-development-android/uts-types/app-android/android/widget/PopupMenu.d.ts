import OnDismissListener from '../../android/widget/PopupMenu/OnDismissListener';
import OnTouchListener from '../../android/view/View/OnTouchListener';
import Context from '../../android/content/Context';
import MenuInflater from '../../android/view/MenuInflater';
import Menu from '../../android/view/Menu';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import OnMenuItemClickListener from '../../android/widget/PopupMenu/OnMenuItemClickListener';
export default class PopupMenu {
    public static class: Class<PopupMenu>;
    static OnDismissListener: typeof OnDismissListener;
    static OnMenuItemClickListener: typeof OnMenuItemClickListener;
    public constructor(param0: Context, param1: View, param2: number, param3: number, param4: number);
    public constructor(param0: Context, param1: View);
    public constructor(param0: Context, param1: View, param2: number);
    public getDragToOpenListener(): OnTouchListener;
    public getMenu(): Menu;
    public setForceShowIcon(param0: boolean): void;
    public setGravity(param0: number): void;
    public getMenuInflater(): MenuInflater;
    public getGravity(): number;
    public setOnDismissListener(param0: OnDismissListener): void;
    public dismiss(): void;
    public inflate(param0: number): void;
    public show(): void;
    public setOnMenuItemClickListener(param0: OnMenuItemClickListener): void;
}
