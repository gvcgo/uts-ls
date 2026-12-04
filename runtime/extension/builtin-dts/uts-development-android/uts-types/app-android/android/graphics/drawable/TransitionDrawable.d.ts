import LayerDrawable from '../../../android/graphics/drawable/LayerDrawable';
import Canvas from '../../../android/graphics/Canvas';
import Class from '../../../java/lang/Class';
import Drawable from '../../../android/graphics/drawable/Drawable';
import Callback from '../../../android/graphics/drawable/Drawable/Callback';
export default class TransitionDrawable extends LayerDrawable implements Callback {
    public static class: Class<TransitionDrawable>;
    public constructor(param0: Drawable[]);
    public reverseTransition(param0: number): void;
    public resetTransition(): void;
    public draw(param0: Canvas): void;
    public setCrossFadeEnabled(param0: boolean): void;
    public isCrossFadeEnabled(): boolean;
    public startTransition(param0: number): void;
}
