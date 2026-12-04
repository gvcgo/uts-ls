import Set from '../../java/util/Set';
import Class from '../../java/lang/Class';
import GestureStore from '../../android/gesture/GestureStore';
import Gesture from '../../android/gesture/Gesture';
import ArrayList from '../../java/util/ArrayList';
export default class GestureLibrary {
    public static class: Class<GestureLibrary>;
    protected mStore: GestureStore;
    protected constructor();
    public isReadOnly(): boolean;
    public setOrientationStyle(param0: number): void;
    public recognize(param0: Gesture): ArrayList<any>;
    public save(): boolean;
    public setSequenceType(param0: number): void;
    public getOrientationStyle(): number;
    public addGesture(param0: string, param1: Gesture): void;
    public removeGesture(param0: string, param1: Gesture): void;
    public getGestures(param0: string): ArrayList<any>;
    public removeEntry(param0: string): void;
    public load(): boolean;
    public getSequenceType(): number;
    public getGestureEntries(): Set<any>;
}
