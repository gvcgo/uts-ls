import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class AdapterDataObserver {
    public static class: Class<AdapterDataObserver>;
    public constructor();
    public onItemRangeChanged(param0: number, param1: number, param2: Object): void;
    public onStateRestorationPolicyChanged(): void;
    public onItemRangeRemoved(param0: number, param1: number): void;
    public onItemRangeInserted(param0: number, param1: number): void;
    public onItemRangeChanged(param0: number, param1: number): void;
    public onChanged(): void;
    public onItemRangeMoved(param0: number, param1: number, param2: number): void;
}
