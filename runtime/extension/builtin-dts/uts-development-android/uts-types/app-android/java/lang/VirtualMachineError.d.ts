import Throwable from '../../java/lang/Throwable';
import Error from '../../java/lang/Error';
import Class from '../../java/lang/Class';
export default class VirtualMachineError extends Error {
    public static class: Class<VirtualMachineError>;
    public constructor();
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
}
