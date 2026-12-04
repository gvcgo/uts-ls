import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import ArrayList from '../../java/util/ArrayList';
export default class Observable<T> {
    public static class: Class<Observable<any>>;
    protected mObservers: ArrayList<any>;
    public constructor();
    public unregisterAll(): void;
    public registerObserver(param0: Object): void;
    public unregisterObserver(param0: Object): void;
}
