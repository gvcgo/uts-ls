import OnMagnificationChangedListener from '../../../android/accessibilityservice/AccessibilityService/MagnificationController/OnMagnificationChangedListener';
import Handler from '../../../android/os/Handler';
import Class from '../../../java/lang/Class';
import Region from '../../../android/graphics/Region';
export default class MagnificationController {
    public static class: Class<MagnificationController>;
    static OnMagnificationChangedListener: typeof OnMagnificationChangedListener;
    public constructor();
    public reset(param0: boolean): boolean;
    public removeListener(param0: OnMagnificationChangedListener): boolean;
    public setCenter(param0: number, param1: number, param2: boolean): boolean;
    public getScale(): number;
    public setScale(param0: number, param1: boolean): boolean;
    public getCenterX(): number;
    public addListener(param0: OnMagnificationChangedListener): void;
    public addListener(param0: OnMagnificationChangedListener, param1: Handler): void;
    public getCenterY(): number;
    public getMagnificationRegion(): Region;
}
