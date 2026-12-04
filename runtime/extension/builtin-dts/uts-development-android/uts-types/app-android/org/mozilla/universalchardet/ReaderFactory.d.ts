import Charset from '../../../java/nio/charset/Charset';
import Class from '../../../java/lang/Class';
import Reader from '../../../java/io/Reader';
import File from '../../../java/io/File';
export default class ReaderFactory {
    public static class: Class<ReaderFactory>;
    public static createReaderFromFile(param0: File, param1: Charset): Reader;
    public static createReaderFromFile(param0: File): Reader;
}
