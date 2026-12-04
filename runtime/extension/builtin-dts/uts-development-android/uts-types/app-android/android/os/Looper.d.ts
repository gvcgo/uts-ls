import MessageQueue from '../../android/os/MessageQueue';
import Thread from '../../java/lang/Thread';
import Class from '../../java/lang/Class';
import Printer from '../../android/util/Printer';
export default class Looper {
    public static class: Class<Looper>;
    public toString(): string;
    public getThread(): Thread;
    public quitSafely(): void;
    public setMessageLogging(param0: Printer): void;
    public isCurrentThread(): boolean;
    public getQueue(): MessageQueue;
    public dump(param0: Printer, param1: string): void;
    public quit(): void;
    public static prepare(): void;
    public static prepareMainLooper(): void;
    public static myQueue(): MessageQueue;
    public static myLooper(): Looper;
    public static getMainLooper(): Looper;
    public static loop(): void;
}
