import List from '../../java/util/List';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import File from '../../java/io/File';
export default class FilePathComponents {
    public static class: Class<FilePathComponents>;
    public constructor(param0: File, param1: List<any>);
    public toString(): string;
    public component2(): List<any>;
    public equals(param0: Object | undefined): boolean;
    public isRooted(): boolean;
    public getRootName(): string;
    public getRoot(): File;
    public component1(): File;
    public getSegments(): List<any>;
    public getSize(): number;
    public subPath(param0: number, param1: number): File;
    public copy(param0: File, param1: List<any>): FilePathComponents;
    public hashCode(): number;
}
