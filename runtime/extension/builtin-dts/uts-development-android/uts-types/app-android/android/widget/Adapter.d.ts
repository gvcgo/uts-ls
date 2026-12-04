import CharSequence from '../../java/lang/CharSequence';
import View from '../../android/view/View';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import DataSetObserver from '../../android/database/DataSetObserver';
import ViewGroup from '../../android/view/ViewGroup';
export default interface Adapter {
    static IGNORE_ITEM_VIEW_TYPE: number;
    static NO_SELECTION: number;
    getItem(param0: number): Object;
    unregisterDataSetObserver(param0: DataSetObserver): void;
    getItemId(param0: number): number;
    isEmpty(): boolean;
    getAutofillOptions(): CharSequence[];
    registerDataSetObserver(param0: DataSetObserver): void;
    getCount(): number;
    getViewTypeCount(): number;
    getView(param0: number, param1: View, param2: ViewGroup): View;
    getItemViewType(param0: number): number;
    hasStableIds(): boolean;
}
