import Typeface from '../../../android/graphics/Typeface';
import Context from '../../../android/content/Context';
import FontFamilyResult from '../../../androidx/core/provider/FontsContractCompat/FontFamilyResult';
import Executor from '../../../java/util/concurrent/Executor';
import TypefaceResult from '../../../androidx/core/provider/FontRequestWorker/TypefaceResult';
import FontRequest from '../../../androidx/core/provider/FontRequest';
import LruCache from '../../../androidx/collection/LruCache';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import CallbackWithHandler from '../../../androidx/core/provider/CallbackWithHandler';
import ExecutorService from '../../../java/util/concurrent/ExecutorService';
import SimpleArrayMap from '../../../androidx/collection/SimpleArrayMap';
export default class FontRequestWorker {
    public static class: Class<FontRequestWorker>;
    public static LOCK: Object;
    public static sTypefaceCache: LruCache<any, any>;
    public static PENDING_REPLIES: SimpleArrayMap<any, any>;
    public static getFontSync(param0: string, param1: Context, param2: FontRequest, param3: number): TypefaceResult;
    public static resetTypefaceCache(): void;
    public static requestFontSync(param0: Context, param1: FontRequest, param2: CallbackWithHandler, param3: number, param4: number): Typeface;
    public static requestFontAsync(param0: Context, param1: FontRequest, param2: number, param3: Executor, param4: CallbackWithHandler): Typeface;
}
