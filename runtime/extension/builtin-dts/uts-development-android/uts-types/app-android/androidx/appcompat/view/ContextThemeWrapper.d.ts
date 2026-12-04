import Context from '../../../android/content/Context';
import LayoutInflater from '../../../android/view/LayoutInflater';
import AssetManager from '../../../android/content/res/AssetManager';
import Configuration from '../../../android/content/res/Configuration';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Theme from '../../../android/content/res/Resources/Theme';
import ContextWrapper from '../../../android/content/ContextWrapper';
import Resources from '../../../android/content/res/Resources';
export default class ContextThemeWrapper extends ContextWrapper {
    public static class: Class<ContextThemeWrapper>;
    public constructor(param0: Context, param1: Theme);
    public constructor();
    public constructor(param0: Context, param1: number);
    public applyOverrideConfiguration(param0: Configuration): void;
    public getTheme(): Theme;
    public getAssets(): AssetManager;
    protected attachBaseContext(param0: Context): void;
    public getSystemService(param0: string): Object;
    public setTheme(param0: number): void;
    protected onApplyThemeResource(param0: Theme, param1: number, param2: boolean): void;
    public getSystemService<T>(param0: Class<any>): Object;
    public getResources(): Resources;
    public getThemeResId(): number;
}
