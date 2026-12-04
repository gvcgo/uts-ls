import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface ListUpdateCallback {
    onChanged(param0: number, param1: number, param2: Object): void;
    onInserted(param0: number, param1: number): void;
    onMoved(param0: number, param1: number): void;
    onRemoved(param0: number, param1: number): void;
}
