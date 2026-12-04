import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
export default class CyclicBarrier {
    public static class: Class<CyclicBarrier>;
    public constructor(param0: number);
    public constructor(param0: number, param1: Runnable);
    public isBroken(): boolean;
    public getParties(): number;
    public await(param0: number, param1: TimeUnit): number;
    public reset(): void;
    public await(): number;
    public getNumberWaiting(): number;
}
