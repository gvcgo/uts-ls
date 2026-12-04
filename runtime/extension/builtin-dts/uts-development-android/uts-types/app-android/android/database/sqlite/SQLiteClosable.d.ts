import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
export default class SQLiteClosable implements Closeable {
    public static class: Class<SQLiteClosable>;
    public constructor();
    protected onAllReferencesReleased(): void;
    public releaseReference(): void;
    protected onAllReferencesReleasedFromContainer(): void;
    public close(): void;
    public acquireReference(): void;
    public releaseReferenceFromContainer(): void;
}
