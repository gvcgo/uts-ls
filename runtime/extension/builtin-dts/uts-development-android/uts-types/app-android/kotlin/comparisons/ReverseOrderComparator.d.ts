import Object from '../../java/lang/Object';
import Comparable from '../../java/lang/Comparable';
import Class from '../../java/lang/Class';
import Comparator from '../../java/util/Comparator';
export default class ReverseOrderComparator implements Comparator {
    public static class: Class<ReverseOrderComparator>;
    public static INSTANCE: ReverseOrderComparator;
    public static reversed(): Comparator<any>;
    public static compare(param0: Object, param1: Object): number;
    public static compare(param0: Comparable<any>, param1: Comparable<any>): number;
}
