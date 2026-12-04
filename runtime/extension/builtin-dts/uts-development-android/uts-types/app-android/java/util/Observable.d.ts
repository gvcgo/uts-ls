import Observer from '../../java/util/Observer';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Observable {
    public static class: Class<Observable>;
    public constructor();
    protected clearChanged(): void;
    public deleteObserver(param0: Observer): void;
    public hasChanged(): boolean;
    protected setChanged(): void;
    public notifyObservers(): void;
    public deleteObservers(): void;
    public notifyObservers(param0: Object): void;
    public countObservers(): number;
    public addObserver(param0: Observer): void;
}
