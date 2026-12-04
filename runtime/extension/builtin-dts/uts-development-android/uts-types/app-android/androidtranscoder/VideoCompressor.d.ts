import Class from '../java/lang/Class';
export default class VideoCompressor {
    public static class: Class<VideoCompressor>;
    public compressVideo(param0: io.dcloud.common.DHInterface.IWebview, param1: string[]): void;
    public static callBackError(param0: io.dcloud.common.DHInterface.IWebview, param1: string, param2: string, param3: number): void;
    public static getInstance(): VideoCompressor;
    public static callBackSuccess(param0: io.dcloud.common.DHInterface.IWebview, param1: string, param2: string): void;
}
