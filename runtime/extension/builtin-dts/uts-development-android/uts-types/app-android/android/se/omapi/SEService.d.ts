import Context from '../../../android/content/Context';
import Executor from '../../../java/util/concurrent/Executor';
import OnConnectedListener from '../../../android/se/omapi/SEService/OnConnectedListener';
import Reader from '../../../android/se/omapi/Reader';
import Class from '../../../java/lang/Class';
export default class SEService {
    public static class: Class<SEService>;
    public static ACTION_SECURE_ELEMENT_STATE_CHANGED: string;
    public static EXTRA_READER_NAME: string;
    public static EXTRA_READER_STATE: string;
    static OnConnectedListener: typeof OnConnectedListener;
    public constructor(param0: Context, param1: Executor, param2: OnConnectedListener);
    public isConnected(): boolean;
    public getVersion(): string;
    public getUiccReader(param0: number): Reader;
    public shutdown(): void;
    public getReaders(): Reader[];
}
