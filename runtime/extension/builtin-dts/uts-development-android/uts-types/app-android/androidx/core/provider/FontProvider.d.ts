import FontFamilyResult from '../../../androidx/core/provider/FontsContractCompat/FontFamilyResult';
import Context from '../../../android/content/Context';
import PackageManager from '../../../android/content/pm/PackageManager';
import CancellationSignal from '../../../android/os/CancellationSignal';
import FontRequest from '../../../androidx/core/provider/FontRequest';
import FontInfo from '../../../androidx/core/provider/FontsContractCompat/FontInfo';
import ProviderInfo from '../../../android/content/pm/ProviderInfo';
import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
import Comparator from '../../../java/util/Comparator';
import Resources from '../../../android/content/res/Resources';
import Signature from '../../../android/content/pm/Signature';
export default class FontProvider {
    public static class: Class<FontProvider>;
    public static getFontFamilyResult(param0: Context, param1: FontRequest, param2: CancellationSignal): FontFamilyResult;
    public static getProvider(param0: PackageManager, param1: FontRequest, param2: Resources): ProviderInfo;
    public static query(param0: Context, param1: FontRequest, param2: string, param3: CancellationSignal): FontInfo[];
}
