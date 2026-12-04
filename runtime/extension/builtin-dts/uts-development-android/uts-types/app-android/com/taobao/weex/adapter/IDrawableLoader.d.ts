import Class from '../../../../java/lang/Class';
import AnimatedTarget from '../../../../com/taobao/weex/adapter/IDrawableLoader/AnimatedTarget';
import DrawableStrategy from '../../../../com/taobao/weex/adapter/DrawableStrategy';
import StaticTarget from '../../../../com/taobao/weex/adapter/IDrawableLoader/StaticTarget';
import DrawableTarget from '../../../../com/taobao/weex/adapter/IDrawableLoader/DrawableTarget';
export default interface IDrawableLoader {
    static DrawableTarget: typeof DrawableTarget;
    static StaticTarget: typeof StaticTarget;
    static AnimatedTarget: typeof AnimatedTarget;
    setDrawable(param0: string, param1: DrawableTarget, param2: DrawableStrategy): void;
}
