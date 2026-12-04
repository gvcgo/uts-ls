import Future from '../java/util/concurrent/Future';
import ThreadPoolExecutor from '../java/util/concurrent/ThreadPoolExecutor';
import FileDescriptor from '../java/io/FileDescriptor';
import Listener from '../androidtranscoder/MediaTranscoder/Listener';
import Class from '../java/lang/Class';
import MediaFormatStrategy from '../androidtranscoder/format/MediaFormatStrategy';
export default class MediaTranscoder {
    public static class: Class<MediaTranscoder>;
    static Listener: typeof Listener;
    public transcodeVideo(param0: FileDescriptor, param1: string, param2: Listener): Future<any>;
    public transcodeVideo(param0: FileDescriptor, param1: string, param2: MediaFormatStrategy, param3: Listener): Future<any>;
    public transcodeVideo(param0: string, param1: string, param2: MediaFormatStrategy, param3: Listener): Future<any>;
    public static getInstance(): MediaTranscoder;
}
