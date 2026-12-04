import Class from '../../../java/lang/Class';
export default class MimeTypeFilter {
    public static class: Class<MimeTypeFilter>;
    public static matches(param0: string, param1: string): boolean;
    public static matches(param0: string[], param1: string): string;
    public static matchesMany(param0: string[], param1: string): string[];
    public static matches(param0: string, param1: string[]): string;
}
