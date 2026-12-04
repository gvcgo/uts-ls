import { TimeUnit } from '../../../../../../java/util/concurrent/TimeUnit';
import Object from '../../../../../../java/lang/Object';
import Class from '../../../../../../java/lang/Class';
import LinkedBlockingDeque from '../../../../../../com/nostra13/dcloudimageloader/core/assist/deque/LinkedBlockingDeque';
export default class LIFOLinkedBlockingDeque<T> extends LinkedBlockingDeque {
    public static class: Class<LIFOLinkedBlockingDeque<any>>;
    public constructor();
    public remove(param0: Object): boolean;
    public remove(): Object;
    public offer(param0: Object, param1: number, param2: TimeUnit): boolean;
    public offer(param0: Object): boolean;
}
