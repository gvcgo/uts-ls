import Context from '../../../android/content/Context';
import AssetManager from '../../../android/content/res/AssetManager';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Theme from '../../../android/content/res/Resources/Theme';
import ContextWrapper from '../../../android/content/ContextWrapper';
import ArrayList from '../../../java/util/ArrayList';
import Resources from '../../../android/content/res/Resources';
export default class TintContextWrapper extends ContextWrapper {
    public static class: Class<TintContextWrapper>;
    public getTheme(): Theme;
    public getAssets(): AssetManager;
    public getResources(): Resources;
    public setTheme(param0: number): void;
    public static wrap(param0: Context): Context;
}
