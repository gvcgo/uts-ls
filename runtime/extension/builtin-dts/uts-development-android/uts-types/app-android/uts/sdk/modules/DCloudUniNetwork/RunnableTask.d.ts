import Looper from '../../../../android/os/Looper';
import Class from '../../../../java/lang/Class';
import Function0 from '../../../../kotlin/jvm/functions/Function0';
import Runnable from '../../../../java/lang/Runnable';
export default class RunnableTask implements Runnable {
    public static class: Class<RunnableTask>;
    public constructor(param0: Looper | undefined, param1: Function0<any>);
    public run(): void;
    public execute(): void;
}
