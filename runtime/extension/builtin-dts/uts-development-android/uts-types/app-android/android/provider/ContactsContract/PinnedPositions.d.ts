import ContentResolver from '../../../android/content/ContentResolver';
import Class from '../../../java/lang/Class';
export default class PinnedPositions {
    public static class: Class<PinnedPositions>;
    public static DEMOTED: number;
    public static UNPINNED: number;
    public constructor();
    public static undemote(param0: ContentResolver, param1: number): void;
    public static pin(param0: ContentResolver, param1: number, param2: number): void;
}
