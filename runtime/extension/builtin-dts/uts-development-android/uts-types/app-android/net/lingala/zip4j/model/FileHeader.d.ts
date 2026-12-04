import AbstractFileHeader from '../../../../net/lingala/zip4j/model/AbstractFileHeader';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class FileHeader extends AbstractFileHeader {
    public static class: Class<FileHeader>;
    public constructor();
    public toString(): string;
    public setFileCommentLength(param0: number): void;
    public getExternalFileAttributes(): number[];
    public getInternalFileAttributes(): number[];
    public setDiskNumberStart(param0: number): void;
    public setOffsetLocalHeader(param0: number): void;
    public getOffsetLocalHeader(): number;
    public hashCode(): number;
    public getDiskNumberStart(): number;
    public equals(param0: Object): boolean;
    public setVersionMadeBy(param0: number): void;
    public setExternalFileAttributes(param0: number[]): void;
    public getVersionMadeBy(): number;
    public getFileCommentLength(): number;
    public setFileComment(param0: string): void;
    public setInternalFileAttributes(param0: number[]): void;
    public getFileComment(): string;
}
