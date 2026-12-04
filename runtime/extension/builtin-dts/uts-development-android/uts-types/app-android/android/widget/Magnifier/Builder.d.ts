import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import Magnifier from '../../../android/widget/Magnifier';
import Drawable from '../../../android/graphics/drawable/Drawable';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: View);
    public setDefaultSourceToMagnifierOffset(param0: number, param1: number): Builder;
    public setSourceBounds(param0: number, param1: number, param2: number, param3: number): Builder;
    public build(): Magnifier;
    public setSize(param0: number, param1: number): Builder;
    public setCornerRadius(param0: number): Builder;
    public setClippingEnabled(param0: boolean): Builder;
    public setElevation(param0: number): Builder;
    public setInitialZoom(param0: number): Builder;
    public setOverlay(param0: Drawable): Builder;
}
