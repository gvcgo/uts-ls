import Fragment from '../../android/app/Fragment';
import Bundle from '../../android/os/Bundle';
import CharSequence from '../../java/lang/CharSequence';
import LayoutInflater from '../../android/view/LayoutInflater';
import ViewGroup from '../../android/view/ViewGroup';
import ListAdapter from '../../android/widget/ListAdapter';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import ListView from '../../android/widget/ListView';
export default class ListFragment extends Fragment {
    public static class: Class<ListFragment>;
    public constructor();
    public setEmptyText(param0: CharSequence): void;
    public getListView(): ListView;
    public onDestroyView(): void;
    public onListItemClick(param0: ListView, param1: View, param2: number, param3: number): void;
    public onCreateView(param0: LayoutInflater, param1: ViewGroup, param2: Bundle): View;
    public setListShown(param0: boolean): void;
    public onViewCreated(param0: View, param1: Bundle): void;
    public setListShownNoAnimation(param0: boolean): void;
    public getSelectedItemId(): number;
    public setListAdapter(param0: ListAdapter): void;
    public setSelection(param0: number): void;
    public getSelectedItemPosition(): number;
    public getListAdapter(): ListAdapter;
}
