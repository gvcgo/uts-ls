import Surface from '../../../android/view/Surface';
import Callback from '../../../android/hardware/display/VirtualDisplay/Callback';
import Display from '../../../android/view/Display';
import Class from '../../../java/lang/Class';
export default class VirtualDisplay {
    public static class: Class<VirtualDisplay>;
    static Callback: typeof Callback;
    public constructor();
    public toString(): string;
    public getSurface(): Surface;
    public setSurface(param0: Surface): void;
    public resize(param0: number, param1: number, param2: number): void;
    public getDisplay(): Display;
    public release(): void;
}
