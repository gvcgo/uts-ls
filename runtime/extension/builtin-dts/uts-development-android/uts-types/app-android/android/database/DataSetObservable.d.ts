import Class from '../../java/lang/Class';
import Observable from '../../android/database/Observable';
export default class DataSetObservable extends Observable {
    public static class: Class<DataSetObservable>;
    public constructor();
    public notifyInvalidated(): void;
    public notifyChanged(): void;
}
