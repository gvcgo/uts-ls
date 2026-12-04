import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
export default class RSMessageHandler implements Runnable {
    public static class: Class<RSMessageHandler>;
    protected mID: number;
    protected mLength: number;
    protected mData: number[];
    public constructor();
    public run(): void;
}
