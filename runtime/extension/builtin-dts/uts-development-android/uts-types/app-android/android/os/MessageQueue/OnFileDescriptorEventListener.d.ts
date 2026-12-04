import FileDescriptor from '../../../java/io/FileDescriptor';
import Class from '../../../java/lang/Class';
export default interface OnFileDescriptorEventListener {
    static EVENT_ERROR: number;
    static EVENT_INPUT: number;
    static EVENT_OUTPUT: number;
    onFileDescriptorEvents(param0: FileDescriptor, param1: number): number;
}
