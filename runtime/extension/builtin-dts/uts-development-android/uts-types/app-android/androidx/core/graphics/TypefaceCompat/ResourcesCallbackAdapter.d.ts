import Typeface from '../../../../android/graphics/Typeface';
import Class from '../../../../java/lang/Class';
import FontRequestCallback from '../../../../androidx/core/provider/FontsContractCompat/FontRequestCallback';
import FontCallback from '../../../../androidx/core/content/res/ResourcesCompat/FontCallback';
export default class ResourcesCallbackAdapter extends FontRequestCallback {
    public static class: Class<ResourcesCallbackAdapter>;
    public constructor(param0: FontCallback);
    public onTypefaceRetrieved(param0: Typeface): void;
    public onTypefaceRequestFailed(param0: number): void;
}
