import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface JSCallback {
    invoke(param0: Object): void;
    invokeAndKeepAlive(param0: Object): void;
}
