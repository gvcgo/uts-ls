import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Class from '../../../java/lang/Class';
export default class CountDownLatch {
    public static class: Class<CountDownLatch>;
    public constructor(param0: number);
    public toString(): string;
    public await(): void;
    public await(param0: number, param1: TimeUnit): boolean;
    public countDown(): void;
    public getCount(): number;
}
