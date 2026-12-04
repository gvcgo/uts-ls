import ListActivity from '../../android/app/ListActivity';
import Bundle from '../../android/os/Bundle';
import CharSequence from '../../java/lang/CharSequence';
import Intent from '../../android/content/Intent';
import List from '../../java/util/List';
import PersistableBundle from '../../android/os/PersistableBundle';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import ListView from '../../android/widget/ListView';
import ListItem from '../../android/app/LauncherActivity/ListItem';
export default class LauncherActivity extends ListActivity {
    public static class: Class<LauncherActivity>;
    static ListItem: typeof ListItem;
    public constructor();
    protected onCreate(param0: Bundle): void;
    protected onQueryPackageManager(param0: Intent): List<any>;
    protected onListItemClick(param0: ListView, param1: View, param2: number, param3: number): void;
    public setTitle(param0: number): void;
    protected onSetContentView(): void;
    protected getTargetIntent(): Intent;
    public onCreate(param0: Bundle, param1: PersistableBundle): void;
    protected itemForPosition(param0: number): ListItem;
    public setTitle(param0: CharSequence): void;
    public makeListItems(): List<any>;
    protected intentForPosition(param0: number): Intent;
}
