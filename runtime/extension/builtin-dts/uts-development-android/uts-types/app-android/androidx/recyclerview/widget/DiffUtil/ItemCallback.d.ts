import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class ItemCallback<T> {
    public static class: Class<ItemCallback<any>>;
    public constructor();
    public areItemsTheSame(param0: Object, param1: Object): boolean;
    public areContentsTheSame(param0: Object, param1: Object): boolean;
    public getChangePayload(param0: Object, param1: Object): Object;
}
