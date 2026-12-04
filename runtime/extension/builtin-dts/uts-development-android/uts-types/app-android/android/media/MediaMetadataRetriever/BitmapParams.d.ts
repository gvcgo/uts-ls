import { Config } from '../../../android/graphics/Bitmap/Config';
import Class from '../../../java/lang/Class';
export default class BitmapParams {
    public static class: Class<BitmapParams>;
    public constructor();
    public getPreferredConfig(): Config;
    public getActualConfig(): Config;
    public setPreferredConfig(param0: Config): void;
}
