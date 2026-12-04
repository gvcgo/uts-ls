import Void from '../../java/lang/Void';
import ListIterator from '../../java/util/ListIterator';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default class EmptyIterator implements ListIterator, KMappedMarker {
    public static class: Class<EmptyIterator>;
    public static INSTANCE: EmptyIterator;
    public static nextIndex(): number;
    public static previousIndex(): number;
    public static set(param0: Void): void;
    public static next(): Void;
    public static previous(): Void;
    public static remove(): void;
    public static previous(): Object;
    public static add(param0: Void): void;
    public static hasNext(): boolean;
    public static next(): Object;
    public static hasPrevious(): boolean;
    public static add(param0: Object): void;
    public static set(param0: Object): void;
}
