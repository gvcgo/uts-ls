import Uri from '../../android/net/Uri';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Observable from '../../android/database/Observable';
import ContentObserver from '../../android/database/ContentObserver';
export default class ContentObservable extends Observable {
    public static class: Class<ContentObservable>;
    public constructor();
    public dispatchChange(param0: boolean): void;
    public notifyChange(param0: boolean): void;
    public dispatchChange(param0: boolean, param1: Uri): void;
    public registerObserver(param0: ContentObserver): void;
    public registerObserver(param0: Object): void;
}
