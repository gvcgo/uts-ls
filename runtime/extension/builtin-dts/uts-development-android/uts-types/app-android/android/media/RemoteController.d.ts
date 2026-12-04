import Context from '../../android/content/Context';
import MetadataEditor from '../../android/media/RemoteController/MetadataEditor';
import KeyEvent from '../../android/view/KeyEvent';
import Looper from '../../android/os/Looper';
import OnClientUpdateListener from '../../android/media/RemoteController/OnClientUpdateListener';
import Class from '../../java/lang/Class';
export default class RemoteController {
    public static class: Class<RemoteController>;
    public static POSITION_SYNCHRONIZATION_NONE: number;
    public static POSITION_SYNCHRONIZATION_CHECK: number;
    static OnClientUpdateListener: typeof OnClientUpdateListener;
    public constructor(param0: Context, param1: OnClientUpdateListener, param2: Looper);
    public constructor(param0: Context, param1: OnClientUpdateListener);
    public clearArtworkConfiguration(): boolean;
    public sendMediaKeyEvent(param0: KeyEvent): boolean;
    public editMetadata(): MetadataEditor;
    public getEstimatedMediaPosition(): number;
    public setArtworkConfiguration(param0: number, param1: number): boolean;
    public setSynchronizationMode(param0: number): boolean;
    public seekTo(param0: number): boolean;
}
