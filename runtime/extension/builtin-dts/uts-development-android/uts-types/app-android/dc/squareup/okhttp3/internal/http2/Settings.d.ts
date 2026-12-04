import Class from '../../../../../java/lang/Class';
export default class Settings {
    public static class: Class<Settings>;
    public static INITIAL_WINDOW_SIZE: number;
    public static MAX_HEADER_LIST_SIZE: number;
    public static COUNT: number;
    public static MAX_CONCURRENT_STREAMS: number;
    public static ENABLE_PUSH: number;
    public static DEFAULT_INITIAL_WINDOW_SIZE: number;
    public static HEADER_TABLE_SIZE: number;
    public static MAX_FRAME_SIZE: number;
    public constructor();
    public getMaxConcurrentStreams(param0: number): number;
    public getEnablePush(param0: boolean): boolean;
    public set(param0: number, param1: number): Settings;
    public merge(param0: Settings): void;
    public getMaxHeaderListSize(param0: number): number;
    public isSet(param0: number): boolean;
    public get(param0: number): number;
    public size(): number;
    public getMaxFrameSize(param0: number): number;
    public clear(): void;
    public getHeaderTableSize(): number;
    public getInitialWindowSize(): number;
}
