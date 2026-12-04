import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Runnable from '../../../../java/lang/Runnable';
export default class NamedRunnable implements Runnable {
    public static class: Class<NamedRunnable>;
    protected name: string;
    public constructor(param0: string, param1: Object[]);
    public run(): void;
    protected execute(): void;
}
