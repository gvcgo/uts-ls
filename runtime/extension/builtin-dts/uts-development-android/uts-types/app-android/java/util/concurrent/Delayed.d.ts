import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Class from '../../../java/lang/Class';
import Comparable from '../../../java/lang/Comparable';
export default interface Delayed extends Comparable {
    getDelay(param0: TimeUnit): number;
}
