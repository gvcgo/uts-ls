import OutputStream from '../../java/io/OutputStream';
import Set from '../../java/util/Set';
import Class from '../../java/lang/Class';
import Gesture from '../../android/gesture/Gesture';
import ArrayList from '../../java/util/ArrayList';
import InputStream from '../../java/io/InputStream';
export default class GestureStore {
    public static class: Class<GestureStore>;
    public static ORIENTATION_INVARIANT: number;
    public static SEQUENCE_SENSITIVE: number;
    public static SEQUENCE_INVARIANT: number;
    public static ORIENTATION_SENSITIVE: number;
    public constructor();
    public setOrientationStyle(param0: number): void;
    public recognize(param0: Gesture): ArrayList<any>;
    public setSequenceType(param0: number): void;
    public getOrientationStyle(): number;
    public addGesture(param0: string, param1: Gesture): void;
    public removeGesture(param0: string, param1: Gesture): void;
    public getGestures(param0: string): ArrayList<any>;
    public load(param0: InputStream): void;
    public load(param0: InputStream, param1: boolean): void;
    public removeEntry(param0: string): void;
    public hasChanged(): boolean;
    public save(param0: OutputStream): void;
    public save(param0: OutputStream, param1: boolean): void;
    public getSequenceType(): number;
    public getGestureEntries(): Set<any>;
}
