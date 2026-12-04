import SpinnerAdapter from '../../android/widget/SpinnerAdapter';
import CharSequence from '../../java/lang/CharSequence';
import ListAdapter from '../../android/widget/ListAdapter';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import DataSetObserver from '../../android/database/DataSetObserver';
import ViewGroup from '../../android/view/ViewGroup';
export default class BaseAdapter implements ListAdapter, SpinnerAdapter {
    public static class: Class<BaseAdapter>;
    public constructor();
    public areAllItemsEnabled(): boolean;
    public notifyDataSetChanged(): void;
    public unregisterDataSetObserver(param0: DataSetObserver): void;
    public isEmpty(): boolean;
    public getAutofillOptions(): CharSequence[];
    public isEnabled(param0: number): boolean;
    public setAutofillOptions(param0: CharSequence[]): void;
    public getDropDownView(param0: number, param1: View, param2: ViewGroup): View;
    public notifyDataSetInvalidated(): void;
    public registerDataSetObserver(param0: DataSetObserver): void;
    public getViewTypeCount(): number;
    public getItemViewType(param0: number): number;
    public hasStableIds(): boolean;
}
