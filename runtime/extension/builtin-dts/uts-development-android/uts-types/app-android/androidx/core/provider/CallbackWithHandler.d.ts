import Typeface from '../../../android/graphics/Typeface';
import Handler from '../../../android/os/Handler';
import TypefaceResult from '../../../androidx/core/provider/FontRequestWorker/TypefaceResult';
import FontRequestCallback from '../../../androidx/core/provider/FontsContractCompat/FontRequestCallback';
import Class from '../../../java/lang/Class';
export default class CallbackWithHandler {
    public static class: Class<CallbackWithHandler>;
    public constructor(param0: FontRequestCallback);
    public constructor(param0: FontRequestCallback, param1: Handler);
    public onTypefaceResult(param0: TypefaceResult): void;
}
