import Message from '../../../../android/os/Message';
import Handler from '../../../../android/os/Handler';
import Class from '../../../../java/lang/Class';
import Runnable from '../../../../java/lang/Runnable';
export default class WXRenderHandler extends Handler {
    public static class: Class<WXRenderHandler>;
    public constructor();
    public handleMessage(param0: Message): void;
    public post(param0: string, param1: Runnable): boolean;
}
