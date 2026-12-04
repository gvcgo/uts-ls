import List from '../../../java/util/List';
import ParcelFileDescriptor from '../../../android/os/ParcelFileDescriptor';
import Session from '../../../android/app/blob/BlobStoreManager/Session';
import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
import BlobHandle from '../../../android/app/blob/BlobHandle';
export default class BlobStoreManager {
    public static class: Class<BlobStoreManager>;
    static Session: typeof Session;
    public constructor();
    public releaseLease(param0: BlobHandle): void;
    public abandonSession(param0: number): void;
    public openBlob(param0: BlobHandle): ParcelFileDescriptor;
    public acquireLease(param0: BlobHandle, param1: number): void;
    public acquireLease(param0: BlobHandle, param1: CharSequence, param2: number): void;
    public openSession(param0: number): Session;
    public getLeasedBlobs(): List<any>;
    public acquireLease(param0: BlobHandle, param1: number, param2: number): void;
    public getRemainingLeaseQuotaBytes(): number;
    public acquireLease(param0: BlobHandle, param1: CharSequence): void;
    public createSession(param0: BlobHandle): number;
}
