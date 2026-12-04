import Class from '../../../../java/lang/Class';
import Drawable from '../../../../android/graphics/drawable/Drawable';
export default class AnimationCallback {
    public static class: Class<AnimationCallback>;
    public constructor();
    public onAnimationStart(param0: Drawable): void;
    public onAnimationEnd(param0: Drawable): void;
}
