import Buffer from '../../../../../dc/squareup/okio/Buffer';
import Class from '../../../../../java/lang/Class';
import FileChannel from '../../../../../java/nio/channels/FileChannel';
export default class FileOperator {
    public static class: Class<FileOperator>;
    public constructor(param0: FileChannel);
    public read(param0: number, param1: Buffer, param2: number): void;
    public write(param0: number, param1: Buffer, param2: number): void;
}
