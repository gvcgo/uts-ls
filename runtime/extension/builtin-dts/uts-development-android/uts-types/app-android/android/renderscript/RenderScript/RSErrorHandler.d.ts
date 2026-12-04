import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
export default class RSErrorHandler implements Runnable {
    public static class: Class<RSErrorHandler>;
    protected mErrorMessage: string;
    protected mErrorNum: number;
    public constructor();
    public run(): void;
}
