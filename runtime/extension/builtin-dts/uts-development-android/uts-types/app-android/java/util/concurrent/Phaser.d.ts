import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Class from '../../../java/lang/Class';
export default class Phaser {
    public static class: Class<Phaser>;
    public constructor(param0: number);
    public constructor(param0: Phaser);
    public constructor();
    public constructor(param0: Phaser, param1: number);
    public bulkRegister(param0: number): number;
    public toString(): string;
    public arriveAndAwaitAdvance(): number;
    public awaitAdvanceInterruptibly(param0: number, param1: number, param2: TimeUnit): number;
    public getArrivedParties(): number;
    public getUnarrivedParties(): number;
    protected onAdvance(param0: number, param1: number): boolean;
    public getParent(): Phaser;
    public isTerminated(): boolean;
    public awaitAdvanceInterruptibly(param0: number): number;
    public awaitAdvance(param0: number): number;
    public arriveAndDeregister(): number;
    public getRegisteredParties(): number;
    public arrive(): number;
    public getPhase(): number;
    public forceTermination(): void;
    public register(): number;
    public getRoot(): Phaser;
}
