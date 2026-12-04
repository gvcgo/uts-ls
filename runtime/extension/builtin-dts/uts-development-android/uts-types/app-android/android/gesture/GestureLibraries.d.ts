import Context from '../../android/content/Context';
import ParcelFileDescriptor from '../../android/os/ParcelFileDescriptor';
import GestureLibrary from '../../android/gesture/GestureLibrary';
import Class from '../../java/lang/Class';
import File from '../../java/io/File';
export default class GestureLibraries {
    public static class: Class<GestureLibraries>;
    public static fromFile(param0: string): GestureLibrary;
    public static fromFile(param0: File): GestureLibrary;
    public static fromRawResource(param0: Context, param1: number): GestureLibrary;
    public static fromPrivateFile(param0: Context, param1: string): GestureLibrary;
    public static fromFileDescriptor(param0: ParcelFileDescriptor): GestureLibrary;
}
