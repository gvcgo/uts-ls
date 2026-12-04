import List from '../../java/util/List';
import Class from '../../java/lang/Class';
import Builder from '../../android/webkit/TracingConfig/Builder';
export default class TracingConfig {
    public static class: Class<TracingConfig>;
    public static CATEGORIES_WEB_DEVELOPER: number;
    public static CATEGORIES_NONE: number;
    public static CATEGORIES_FRAME_VIEWER: number;
    public static CATEGORIES_INPUT_LATENCY: number;
    public static RECORD_CONTINUOUSLY: number;
    public static CATEGORIES_RENDERING: number;
    public static CATEGORIES_JAVASCRIPT_AND_RENDERING: number;
    public static CATEGORIES_ALL: number;
    public static CATEGORIES_ANDROID_WEBVIEW: number;
    public static RECORD_UNTIL_FULL: number;
    static Builder: typeof Builder;
    public constructor();
    public getCustomIncludedCategories(): List<any>;
    public getTracingMode(): number;
    public getPredefinedCategories(): number;
}
