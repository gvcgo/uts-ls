import Canvas from '../../android/graphics/Canvas';
import Class from '../../java/lang/Class';
export default class Picture {
    public static class: Class<Picture>;
    public constructor();
    public constructor(param0: Picture);
    public getWidth(): number;
    protected finalize(): void;
    public beginRecording(param0: number, param1: number): Canvas;
    public draw(param0: Canvas): void;
    public getHeight(): number;
    public requiresHardwareAcceleration(): boolean;
    public endRecording(): void;
}
