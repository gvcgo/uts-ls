import OutputStream from '../../../../java/io/OutputStream';
import IntentSender from '../../../../android/content/IntentSender';
import List from '../../../../java/util/List';
import Closeable from '../../../../java/io/Closeable';
import Class from '../../../../java/lang/Class';
import InputStream from '../../../../java/io/InputStream';
export default class Session implements Closeable {
    public static class: Class<Session>;
    public constructor();
    public getParentSessionId(): number;
    public commit(param0: IntentSender): void;
    public removeChildSessionId(param0: number): void;
    public openWrite(param0: string, param1: number, param2: number): OutputStream;
    public getChildSessionIds(): number[];
    public close(): void;
    public abandon(): void;
    public isStaged(): boolean;
    public openRead(param0: string): InputStream;
    public addChildSessionId(param0: number): void;
    public fsync(param0: OutputStream): void;
    public removeSplit(param0: string): void;
    public setStagingProgress(param0: number): void;
    public setChecksums(param0: string, param1: List<any>, param2: number[]): void;
    public getNames(): string[];
    public transfer(param0: string): void;
    public isMultiPackage(): boolean;
}
