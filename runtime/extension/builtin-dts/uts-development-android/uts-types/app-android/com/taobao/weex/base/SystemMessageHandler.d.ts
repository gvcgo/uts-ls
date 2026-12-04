import Message from '../../../../android/os/Message';
import Handler from '../../../../android/os/Handler';
import Class from '../../../../java/lang/Class';
import Method from '../../../../java/lang/reflect/Method';
import Serializable from '../../../../java/io/Serializable';
export default class SystemMessageHandler extends Handler implements Serializable {
    public static class: Class<SystemMessageHandler>;
    public handleMessage(param0: Message): void;
    public static create(param0: number, param1: boolean): SystemMessageHandler;
}
