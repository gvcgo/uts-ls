import List from '../../../java/util/List';
import Slice from '../../../android/app/slice/Slice';
import Collection from '../../../java/util/Collection';
import Uri from '../../../android/net/Uri';
import Set from '../../../java/util/Set';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
export default class SliceManager {
    public static class: Class<SliceManager>;
    public static SLICE_METADATA_KEY: string;
    public static CATEGORY_SLICE: string;
    public constructor();
    public revokeSlicePermission(param0: string, param1: Uri): void;
    public getSliceDescendants(param0: Uri): Collection<any>;
    public unpinSlice(param0: Uri): void;
    public grantSlicePermission(param0: string, param1: Uri): void;
    public getPinnedSlices(): List<any>;
    public getPinnedSpecs(param0: Uri): Set<any>;
    public bindSlice(param0: Intent, param1: Set<any>): Slice;
    public mapIntentToUri(param0: Intent): Uri;
    public checkSlicePermission(param0: Uri, param1: number, param2: number): number;
    public pinSlice(param0: Uri, param1: Set<any>): void;
    public bindSlice(param0: Uri, param1: Set<any>): Slice;
}
