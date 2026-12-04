import Surface from '../../../android/view/Surface';
import Callback from '../../../android/media/projection/MediaProjection/Callback';
import Handler from '../../../android/os/Handler';
import Callback from '../../../android/hardware/display/VirtualDisplay/Callback';
import Class from '../../../java/lang/Class';
import VirtualDisplay from '../../../android/hardware/display/VirtualDisplay';
export default class MediaProjection {
    public static class: Class<MediaProjection>;
    static Callback: typeof Callback;
    public constructor();
    public createVirtualDisplay(param0: string, param1: number, param2: number, param3: number, param4: number, param5: Surface, param6: Callback, param7: Handler): VirtualDisplay;
    public unregisterCallback(param0: Callback): void;
    public registerCallback(param0: Callback, param1: Handler): void;
    public stop(): void;
}
