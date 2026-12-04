import AlertDialog from '../../../../androidx/appcompat/app/AlertDialog';
import KeyEvent from '../../../../android/view/KeyEvent';
import OnClickListener from '../../../../android/content/DialogInterface/OnClickListener';
import MenuBuilder from '../../../../androidx/appcompat/view/menu/MenuBuilder';
import IBinder from '../../../../android/os/IBinder';
import OnKeyListener from '../../../../android/content/DialogInterface/OnKeyListener';
import Callback from '../../../../androidx/appcompat/view/menu/MenuPresenter/Callback';
import OnDismissListener from '../../../../android/content/DialogInterface/OnDismissListener';
import Class from '../../../../java/lang/Class';
import ListMenuPresenter from '../../../../androidx/appcompat/view/menu/ListMenuPresenter';
import DialogInterface from '../../../../android/content/DialogInterface';
export default class MenuDialogHelper implements OnKeyListener, OnClickListener, OnDismissListener, Callback {
    public static class: Class<MenuDialogHelper>;
    public mPresenter: ListMenuPresenter;
    public constructor(param0: MenuBuilder);
    public show(param0: IBinder): void;
    public setPresenterCallback(param0: Callback): void;
    public onKey(param0: DialogInterface, param1: number, param2: KeyEvent): boolean;
    public onOpenSubMenu(param0: MenuBuilder): boolean;
    public onClick(param0: DialogInterface, param1: number): void;
    public onCloseMenu(param0: MenuBuilder, param1: boolean): void;
    public dismiss(): void;
    public onDismiss(param0: DialogInterface): void;
}
