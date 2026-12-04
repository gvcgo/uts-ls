import Context from '../../../android/content/Context';
import VectorEnabledTintResources from '../../../androidx/appcompat/widget/VectorEnabledTintResources';
import Drawable from '../../../android/graphics/drawable/Drawable';
import TintInfo from '../../../androidx/appcompat/widget/TintInfo';
import ColorStateList from '../../../android/content/res/ColorStateList';
import ResourceManagerInternal from '../../../androidx/appcompat/widget/ResourceManagerInternal';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import PorterDuffColorFilter from '../../../android/graphics/PorterDuffColorFilter';
import Class from '../../../java/lang/Class';
export default class AppCompatDrawableManager {
    public static class: Class<AppCompatDrawableManager>;
    public constructor();
    public onDrawableLoadedFromResources(param0: Context, param1: VectorEnabledTintResources, param2: number): Drawable;
    public getTintList(param0: Context, param1: number): ColorStateList;
    public tintDrawableUsingColorFilter(param0: Context, param1: number, param2: Drawable): boolean;
    public getDrawable(param0: Context, param1: number): Drawable;
    public getDrawable(param0: Context, param1: number, param2: boolean): Drawable;
    public onConfigurationChanged(param0: Context): void;
    public static preload(): void;
    public static tintDrawable(param0: Drawable, param1: TintInfo, param2: number[]): void;
    public static getPorterDuffColorFilter(param0: number, param1: Mode): PorterDuffColorFilter;
    public static get(): AppCompatDrawableManager;
}
