import Consumer from '../../../../java/util/function/Consumer';
import ParcelFileDescriptor from '../../../../android/os/ParcelFileDescriptor';
import Executor from '../../../../java/util/concurrent/Executor';
import Closeable from '../../../../java/io/Closeable';
import Class from '../../../../java/lang/Class';
export default class Session implements Closeable {
    public static class: Class<Session>;
    public openRead(): ParcelFileDescriptor;
    public openWrite(param0: number, param1: number): ParcelFileDescriptor;
    public allowPublicAccess(): void;
    public isSameSignatureAccessAllowed(): boolean;
    public allowSameSignatureAccess(): void;
    public close(): void;
    public abandon(): void;
    public isPublicAccessAllowed(): boolean;
    public getSize(): number;
    public allowPackageAccess(param0: string, param1: number[]): void;
    public isPackageAccessAllowed(param0: string, param1: number[]): boolean;
    public commit(param0: Executor, param1: Consumer<any>): void;
}
