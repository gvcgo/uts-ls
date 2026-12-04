import Bundle from '../../android/os/Bundle';
import ListAdapter from '../../android/widget/ListAdapter';
import PersistableBundle from '../../android/os/PersistableBundle';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import ListView from '../../android/widget/ListView';
import Activity from '../../android/app/Activity';
export default class ListActivity extends Activity {
    public static class: Class<ListActivity>;
    public constructor();
    protected onDestroy(): void;
    protected onRestoreInstanceState(param0: Bundle): void;
    public getListView(): ListView;
    public getSelectedItemId(): number;
    protected onListItemClick(param0: ListView, param1: View, param2: number, param3: number): void;
    public setListAdapter(param0: ListAdapter): void;
    public setSelection(param0: number): void;
    public onRestoreInstanceState(param0: Bundle, param1: PersistableBundle): void;
    public onContentChanged(): void;
    public getSelectedItemPosition(): number;
    public getListAdapter(): ListAdapter;
}
