import Context from '../../../../android/content/Context';
import Session from '../../../../android/media/tv/TvInputService/Session';
import Surface from '../../../../android/view/Surface';
import Class from '../../../../java/lang/Class';
export default class HardwareSession extends Session {
    public static class: Class<HardwareSession>;
    public constructor(param0: Context);
    public onSetSurface(param0: Surface): boolean;
    public getHardwareInputId(): string;
    public onHardwareVideoUnavailable(param0: number): void;
    public onHardwareVideoAvailable(): void;
}
