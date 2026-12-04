import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Comparator from '../../java/util/Comparator';
export default class ReversedComparator<T> implements Comparator {
    public static class: Class<ReversedComparator<any>>;
    public constructor(param0: Comparator<any>);
    public getComparator(): Comparator<any>;
    public reversed(): Comparator<any>;
    public compare(param0: Object, param1: Object): number;
}
