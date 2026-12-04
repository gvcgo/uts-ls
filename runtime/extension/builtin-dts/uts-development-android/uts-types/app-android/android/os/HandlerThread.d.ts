import Looper from '../../android/os/Looper';
import Thread from '../../java/lang/Thread';
import Class from '../../java/lang/Class';
export default class HandlerThread extends Thread {
    public static class: Class<HandlerThread>;
    public constructor(param0: string, param1: number);
    public constructor(param0: string);
    public getThreadId(): number;
    public run(): void;
    protected onLooperPrepared(): void;
    public quit(): boolean;
    public getLooper(): Looper;
    public quitSafely(): boolean;
}
