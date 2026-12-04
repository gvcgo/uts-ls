import IInterface from '../../android/os/IInterface';
import FileDescriptor from '../../java/io/FileDescriptor';
import DeathRecipient from '../../android/os/IBinder/DeathRecipient';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default interface IBinder {
    static INTERFACE_TRANSACTION: number;
    static FIRST_CALL_TRANSACTION: number;
    static LIKE_TRANSACTION: number;
    static DUMP_TRANSACTION: number;
    static FLAG_ONEWAY: number;
    static PING_TRANSACTION: number;
    static TWEET_TRANSACTION: number;
    static LAST_CALL_TRANSACTION: number;
    static DeathRecipient: typeof DeathRecipient;
    unlinkToDeath(param0: DeathRecipient, param1: number): boolean;
    pingBinder(): boolean;
    isBinderAlive(): boolean;
    dump(param0: FileDescriptor, param1: string[]): void;
    getInterfaceDescriptor(): string;
    transact(param0: number, param1: Parcel, param2: Parcel, param3: number): boolean;
    linkToDeath(param0: DeathRecipient, param1: number): void;
    queryLocalInterface(param0: string): IInterface;
    dumpAsync(param0: FileDescriptor, param1: string[]): void;
    static getSuggestedMaxIpcSizeBytes(): number;
}
