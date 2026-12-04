import Iterator from '../../java/util/Iterator';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class DrmSupportInfo {
    public static class: Class<DrmSupportInfo>;
    public constructor();
    public equals(param0: Object): boolean;
    public getDescription(): string;
    public addFileSuffix(param0: string): void;
    public getMimeTypeIterator(): Iterator<any>;
    public getFileSuffixIterator(): Iterator<any>;
    public setDescription(param0: string): void;
    public getDescriprition(): string;
    public addMimeType(param0: string): void;
    public hashCode(): number;
}
