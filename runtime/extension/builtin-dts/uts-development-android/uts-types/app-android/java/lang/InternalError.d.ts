import Throwable from '../../java/lang/Throwable';
import VirtualMachineError from '../../java/lang/VirtualMachineError';
import Class from '../../java/lang/Class';
export default class InternalError extends VirtualMachineError {
    public static class: Class<InternalError>;
    public constructor();
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
}
