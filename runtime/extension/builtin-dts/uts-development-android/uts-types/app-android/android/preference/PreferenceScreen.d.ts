import OnItemClickListener from '../../android/widget/AdapterView/OnItemClickListener';
import Parcelable from '../../android/os/Parcelable';
import Dialog from '../../android/app/Dialog';
import PreferenceGroup from '../../android/preference/PreferenceGroup';
import ListAdapter from '../../android/widget/ListAdapter';
import OnDismissListener from '../../android/content/DialogInterface/OnDismissListener';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import ListView from '../../android/widget/ListView';
import AdapterView from '../../android/widget/AdapterView';
import DialogInterface from '../../android/content/DialogInterface';
export default class PreferenceScreen extends PreferenceGroup implements OnItemClickListener, OnDismissListener {
    public static class: Class<PreferenceScreen>;
    public constructor();
    protected onCreateRootAdapter(): ListAdapter;
    protected onClick(): void;
    protected onSaveInstanceState(): Parcelable;
    public onDismiss(param0: DialogInterface): void;
    public getRootAdapter(): ListAdapter;
    protected isOnSameScreenAsChildren(): boolean;
    protected onRestoreInstanceState(param0: Parcelable): void;
    public bind(param0: ListView): void;
    public getDialog(): Dialog;
    public onItemClick(param0: AdapterView<any>, param1: View, param2: number, param3: number): void;
}
