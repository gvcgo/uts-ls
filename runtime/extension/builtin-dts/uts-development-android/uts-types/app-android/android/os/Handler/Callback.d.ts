import Message from '../../../android/os/Message';
import Class from '../../../java/lang/Class';
export default interface Callback {
    handleMessage(param0: Message): boolean;
}
