import Class from '../../../../java/lang/Class';
import InputStream from '../../../../java/io/InputStream';
export default class FileInformation {
    public static class: Class<FileInformation>;
    public constructor();
    public setSize(param0: number): void;
    public getMime(): string;
    public getName(): string;
    public getInputStream(): InputStream | undefined;
    public getSize(): number;
    public setName(param0: string): void;
    public setInputStream(param0: InputStream | undefined): void;
    public setMime(param0: string): void;
}
