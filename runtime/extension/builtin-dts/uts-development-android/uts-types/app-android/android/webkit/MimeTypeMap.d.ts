import Class from '../../java/lang/Class';
export default class MimeTypeMap {
    public static class: Class<MimeTypeMap>;
    public getMimeTypeFromExtension(param0: string): string;
    public getExtensionFromMimeType(param0: string): string;
    public hasExtension(param0: string): boolean;
    public hasMimeType(param0: string): boolean;
    public static getFileExtensionFromUrl(param0: string): string;
    public static getSingleton(): MimeTypeMap;
}
