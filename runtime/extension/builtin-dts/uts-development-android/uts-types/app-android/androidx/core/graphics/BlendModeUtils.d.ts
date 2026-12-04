import { BlendMode } from '../../../android/graphics/BlendMode';
import { BlendModeCompat } from '../../../androidx/core/graphics/BlendModeCompat';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Class from '../../../java/lang/Class';
export default class BlendModeUtils {
    public static class: Class<BlendModeUtils>;
    public static obtainBlendModeFromCompat(param0: BlendModeCompat): BlendMode;
    public static obtainPorterDuffFromCompat(param0: BlendModeCompat): Mode;
}
