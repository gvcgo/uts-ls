import ListUpdateCallback from '../../../../androidx/recyclerview/widget/ListUpdateCallback';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Comparator from '../../../../java/util/Comparator';
export default class Callback implements Comparator, ListUpdateCallback {
    public static class: Class<Callback>;
    public constructor();
    public onChanged(param0: number, param1: number, param2: Object): void;
    public areContentsTheSame(param0: Object, param1: Object): boolean;
    public areItemsTheSame(param0: Object, param1: Object): boolean;
    public compare(param0: Object, param1: Object): number;
    public getChangePayload(param0: Object, param1: Object): Object;
    public onChanged(param0: number, param1: number): void;
}
