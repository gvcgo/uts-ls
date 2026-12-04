import SurfaceControl from '../../../android/view/SurfaceControl';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public build(): SurfaceControl;
    public setName(param0: string): Builder;
    public setFormat(param0: number): Builder;
    public setBufferSize(param0: number, param1: number): Builder;
    public setParent(param0: SurfaceControl): Builder;
    public setOpaque(param0: boolean): Builder;
}
